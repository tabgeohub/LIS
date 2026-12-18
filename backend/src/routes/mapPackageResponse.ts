import type { Request, Response } from "express";
import type { FileHandle } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";

type Range = { start: number; end: number } | "unsatisfiable" | null;
export class PackageClientDisconnected extends Error {}

// Ignore malformed and multipart ranges; only valid unsatisfiable ranges get 416.
export function parsePackageRange(value: string, size: number): Range {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const total = BigInt(size);
  if (!match[1]) {
    const suffix = BigInt(match[2]);
    if (suffix === 0n) return "unsatisfiable";
    return { start: Number(suffix >= total ? 0n : total - suffix), end: size - 1 };
  }
  const start = BigInt(match[1]);
  const end = match[2] ? BigInt(match[2]) : total - 1n;
  if (match[2] && end < start) return null;
  if (start >= total) return "unsatisfiable";
  return { start: Number(start), end: Number(end >= total ? total - 1n : end) };
}

export async function sendMapPackage(req: Request, res: Response, file: FileHandle, size: number, digest: string): Promise<void> {
  if (!Number.isSafeInteger(size) || size <= 0) throw new Error("Invalid package size");
  const etag = `"${digest}"`;
  res.set({ "Accept-Ranges": "bytes", "ETag": etag, "Content-Type": "application/octet-stream" });
  let range: Range = null;
  if (req.method !== "HEAD" && req.headers.range && (!req.headers["if-range"] || req.headers["if-range"] === etag)) {
    range = parsePackageRange(req.headers.range, size);
  }
  if (range === "unsatisfiable") {
    res.status(416).set({ "Content-Range": `bytes */${size}`, "Content-Length": "0" }).end();
    return;
  }
  const start = range?.start ?? 0;
  const end = range?.end ?? size - 1;
  if (range) res.status(206).set("Content-Range", `bytes ${start}-${end}/${size}`);
  res.set("Content-Length", String(end - start + 1));
  if (req.method === "HEAD") { res.end(); return; }
  // Read the first block before committing headers. A failed first SMB read
  // can then use the route's normal JSON error response.
  const first = Buffer.allocUnsafe(Math.min(64 * 1024, end - start + 1));
  const { bytesRead } = await file.read(first, 0, first.length, start);
  if (bytesRead === 0) throw new Error("Package ended before the requested range.");
  res.write(first.subarray(0, bytesRead));
  const remaining = end - start + 1 - bytesRead;
  if (remaining === 0) {
    res.end();
    return;
  }
  let delivered = 0;
  const count = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      delivered += chunk.length;
      callback(null, chunk);
    },
    flush(callback) {
      callback(delivered === remaining ? undefined : new Error("Package ended before the requested range."));
    },
  });
  const source = file.createReadStream({ start: start + bytesRead, end, autoClose: false });
  let sourceFailure: Error | undefined;
  source.on("error", (error) => { sourceFailure = error; });
  try {
    await pipeline(source, count, res);
  } catch (error) {
    const sourceCode = (sourceFailure as NodeJS.ErrnoException | undefined)?.code;
    if (req.aborted && (!sourceFailure || sourceCode === "ERR_STREAM_PREMATURE_CLOSE" || sourceCode === "ABORT_ERR")) {
      throw new PackageClientDisconnected();
    }
    if (!sourceFailure && (error as NodeJS.ErrnoException).code === "ERR_STREAM_PREMATURE_CLOSE" && !req.aborted) {
      // The response closed before completion. Source errors retain their
      // original error and are reported as storage failures by the routes.
      throw new PackageClientDisconnected();
    }
    throw sourceFailure ?? error;
  }
}
