import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import express from "express";
import session from "express-session";
import { TokenSet } from "openid-client";
import basemapsRouter from "./basemaps";
import { checkRangeResponses, checkPackageDenied } from "./mapPackageResponse.testHelper";

const bytes = Buffer.from("offline topo package");
const name = "topovector.tpkx";
const sha256 = createHash("sha256").update(bytes).digest("hex");
const entry = { name, title: "Topo Vector (offline)", url: `packages/${sha256}/${name}`, size_bytes: bytes.length, sha256 };
const catalog = JSON.stringify({ basemaps: [entry] });

test("basemaps catalog and packages", async (t) => {
  t.mock.method(console, "error", () => {});
  const originalSharePath = process.env.LIS_SHARE_PATH;
  const sharePath = await mkdtemp(path.join(os.tmpdir(), "lis-basemaps-"));
  t.after(async () => {
    if (originalSharePath === undefined) delete process.env.LIS_SHARE_PATH;
    else process.env.LIS_SHARE_PATH = originalSharePath;
    await rm(sharePath, { recursive: true, force: true });
  });
  process.env.LIS_SHARE_PATH = sharePath;

  const basemapsPath = path.join(sharePath, "Basemaps");
  const catalogPath = path.join(basemapsPath, "basemaps.json");
  await mkdir(basemapsPath);
  await writeFile(catalogPath, catalog);
  const versionPath = path.join(basemapsPath, "packages", entry.sha256);
  await mkdir(versionPath, { recursive: true });
  const packagePath = path.join(versionPath, entry.name);
  await writeFile(packagePath, bytes);

  const app = express();
  app.use(session({ secret: "layers-test-secret", resave: false, saveUninitialized: false }));
  app.post("/fixture-login/:role", (req, res) => {
    const roles = { nn: ["RWS NN"], mn: ["EXT MN"], admin: ["admin"], other: ["other"] }[req.params.role] ?? [];
    const claims = Buffer.from(JSON.stringify({ realm_access: { roles } })).toString("base64url");
    req.session.auth = {
      tokenSet: new TokenSet({ access_token: `e30.${claims}.fixture`, expires_in: 3600 }),
      userInfo: { sub: "fixture-user" },
    };
    res.sendStatus(204);
  });
  app.use("/api/basemaps", basemapsRouter);

  const server = app.listen(0, "127.0.0.1");
  t.after(() => new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");
  const baseUrl = `http://127.0.0.1:${address.port}`;
  const catalogUrl = `${baseUrl}/api/basemaps/basemaps.json`;

  async function signIn(role: string) {
    const login = await fetch(`${baseUrl}/fixture-login/${role}`, { method: "POST" });
    assert.equal(login.status, 204);
    const cookie = login.headers.get("set-cookie")?.split(";")[0];
    assert(cookie);
    return cookie;
  }
  const [cookie, mnCookie, adminCookie, otherCookie] = await Promise.all(
    ["nn", "mn", "admin", "other"].map(signIn)
  );
  const getCatalog = (as = cookie) => fetch(catalogUrl, { headers: { cookie: as } });
  const getPackage = (url: string, as?: string, method = "GET") =>
    fetch(`${baseUrl}/api/basemaps/${url}`, { method, headers: as ? { cookie: as } : {} });

  for (const request of [await fetch(catalogUrl), await getPackage(entry.url)]) {
    assert.equal(request.status, 401);
    const id = request.headers.get("x-lis-request-id");
    assert(id);
    assert.equal((await request.json() as { request_id: string }).request_id, id);
  }
  assert.equal((await getCatalog(otherCookie)).status, 403);
  assert.equal((await getPackage(entry.url, otherCookie)).status, 403);
  for (const sessionCookie of [cookie, mnCookie, adminCookie]) {
    assert.deepEqual(await (await getCatalog(sessionCookie)).json(), { basemaps: [entry] });
  }

  const packageURL = baseUrl + "/api/basemaps/" + entry.url;
  await checkPackageDenied(packageURL, 401);
  await checkPackageDenied(packageURL, 403, otherCookie);
  await checkPackageDenied(packageURL.replace(/packages\/[a-f0-9]+/, "packages/" + "b".repeat(64)), 404, cookie);
  await checkRangeResponses(`${baseUrl}/api/basemaps/${entry.url}`, cookie, bytes, sha256);
  const head = await getPackage(entry.url, cookie, "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("content-length"), String(bytes.length));
  assert.equal(await head.text(), "");
  const get = await getPackage(entry.url, cookie);
  assert.equal(get.status, 200);
  assert.deepEqual(Buffer.from(await get.arrayBuffer()), bytes);
  assert.equal((await getPackage(`packages/${"a".repeat(64)}/${name}`, cookie)).status, 404);
  assert.equal((await getPackage(`packages/${sha256}/%2e%2e%2f${name}`, cookie)).status, 404);

  await writeFile(packagePath, "different length");
  await checkPackageDenied(packageURL, 503, cookie);
  assert.equal((await getPackage(entry.url, cookie, "HEAD")).status, 503);
  await rm(packagePath);
  await checkPackageDenied(packageURL, 404, cookie);
  const missing = await getPackage(entry.url, cookie);
  assert.equal(missing.status, 404);
  assert.equal((await missing.json() as { code: string }).code, "BASEMAP_PACKAGE_MISSING");

  await writeFile(catalogPath, JSON.stringify({ basemaps: [{ ...entry, url: "https://other.example/package" }] }));
  await checkPackageDenied(packageURL, 503, cookie);
  const invalid = await getCatalog();
  assert.equal(invalid.status, 503);
  assert.equal((await invalid.json() as { code: string }).code, "BASEMAP_CATALOG_INVALID");

  await writeFile(catalogPath, "\uFEFF" + catalog);
  assert.deepEqual(await (await getCatalog()).json(), { basemaps: [entry] });
});
