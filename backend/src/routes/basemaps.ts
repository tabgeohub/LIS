import { Router, type Response } from "express";
import { randomUUID } from "node:crypto";
import { lstat } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { requireSessionAuthWithError } from "../helpers/auth/requireSessionAuth";
import { getSessionRealmRoles, pickRegioRoleFromRealmRoles } from "../helpers/queries/shared/resolveRegioFilter";
import { openVersionedPackage, readCatalog } from "./mapPackageStorage";

const router = Router();
const requestIdHeader = "X-LIS-Request-ID";
const errors = {
  BASEMAP_AUTH_REQUIRED: [401, "Authentication required"],
  BASEMAP_ACCESS_DENIED: [403, "A LIS region or admin role is required."],
  BASEMAP_CATALOG_NOT_FOUND: [404, "Basemap catalog not found."],
  BASEMAP_PACKAGE_NOT_FOUND: [404, "Basemap package not found."],
  BASEMAP_PACKAGE_MISSING: [404, "A published basemap package is missing."],
  BASEMAP_CATALOG_INVALID: [503, "Basemap catalog is invalid."],
  BASEMAP_STORAGE_UNAVAILABLE: [503, "Basemap storage is unavailable."],
} as const;
type BasemapErrorCode = keyof typeof errors;

function sendError(res: Response, code: BasemapErrorCode) {
  const [status, message] = errors[code];
  res.status(status).json({ message, code, request_id: res.get(requestIdHeader) });
}

router.use((_req, res, next) => {
  res.set(requestIdHeader, randomUUID()).set({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  next();
});

const requireSession = requireSessionAuthWithError((res) => sendError(res, "BASEMAP_AUTH_REQUIRED"));

function validVersion(sha256: unknown, name: unknown): boolean {
  return typeof sha256 === "string" && /^[a-f0-9]{64}$/.test(sha256) &&
    typeof name === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]*\.tpkx$/.test(name) && name.length <= 255;
}

type Basemap = { name: string; title: string; url: string; size_bytes: number; sha256: string };

function decodeCatalog(data: Buffer): Basemap[] {
  const catalog = JSON.parse(data.toString("utf8").replace(/^\uFEFF/, ""));
  if (!Array.isArray(catalog?.basemaps)) throw new Error("Missing basemaps array.");
  const names = new Set<string>();
  return catalog.basemaps.map((entry: unknown) => {
    if (!entry || typeof entry !== "object") throw new Error("Invalid basemap.");
    const { name, title, url, size_bytes, sha256 } = entry as Partial<Basemap>;
    if (
      typeof name !== "string" || typeof sha256 !== "string" || !validVersion(sha256, name) ||
      names.has(name.toLowerCase()) || url !== `packages/${sha256}/${name}` ||
      typeof title !== "string" || !title.trim() || title.length > 160 ||
      typeof size_bytes !== "number" || !Number.isSafeInteger(size_bytes) || size_bytes <= 0
    ) throw new Error("Invalid basemap.");
    names.add(name.toLowerCase());
    return { name, title, url, size_bytes, sha256 };
  });
}

router.get<{ sha256?: string; filename?: string }>(["/basemaps.json", "/packages/:sha256/:filename"],
  requireSession, async (req, res) => {
  const role = pickRegioRoleFromRealmRoles(getSessionRealmRoles(req));
  if (role !== "admin" && !/^(?:RWS|EXT)\s+[A-Za-z0-9]+$/.test(role?.trim() ?? "")) {
    sendError(res, "BASEMAP_ACCESS_DENIED");
    return;
  }
  const { sha256, filename } = req.params;
  if (filename !== undefined && !validVersion(sha256, filename)) {
    sendError(res, "BASEMAP_PACKAGE_NOT_FOUND");
    return;
  }
  const root = path.resolve(process.env.LIS_SHARE_PATH?.trim() || "/mnt/lis-share", "Basemaps");
  let operation = "read_catalog";
  const logFailure = (code: BasemapErrorCode) => {
    console.error("[basemaps]", { request_id: res.get(requestIdHeader), operation, code });
  };
  try {
    if (!(await lstat(root)).isDirectory()) throw new Error("Invalid basemap directory.");
    const data = await readCatalog(path.join(root, "basemaps.json"));
    if (!data) {
      sendError(res, "BASEMAP_CATALOG_NOT_FOUND");
      return;
    }
    operation = "validate_catalog";
    const basemaps = decodeCatalog(data);
    if (filename === undefined) {
      res.json({ basemaps });
      return;
    }

    const entry = basemaps.find((item) => item.name === filename && item.sha256 === sha256);
    if (!entry) {
      sendError(res, "BASEMAP_PACKAGE_NOT_FOUND");
      return;
    }
    operation = "open_package";
    const file = await openVersionedPackage(path.join(root, "packages"), entry.sha256, entry.name);
    if (!file) {
      logFailure("BASEMAP_PACKAGE_MISSING");
      sendError(res, "BASEMAP_PACKAGE_MISSING");
      return;
    }

    try {
      const stats = await file.stat();
      if (!stats.isFile() || stats.size !== entry.size_bytes) throw new Error("Basemap size differs from the catalog.");
      res.type("application/octet-stream").set("Content-Length", String(stats.size));
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      operation = "stream_package";
      await pipeline(file.createReadStream({ autoClose: false }), res);
    } finally {
      await file.close();
    }
  } catch (error) {
    if (operation === "stream_package" && (error as NodeJS.ErrnoException)?.code === "ERR_STREAM_PREMATURE_CLOSE") return;
    const code = operation === "validate_catalog" ? "BASEMAP_CATALOG_INVALID" : "BASEMAP_STORAGE_UNAVAILABLE";
    logFailure(code);
    if (!res.headersSent && !res.destroyed) {
      res.removeHeader("Content-Length");
      sendError(res, code);
    }
  }
});

export default router;
