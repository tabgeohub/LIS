import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { PackageClientDisconnected, parsePackageRange, sendMapPackage } from "./mapPackageResponse";
import { PassThrough, Readable } from "node:stream";
import type { Request, Response } from "express";
import type { FileHandle } from "node:fs/promises";

async function checkStreamFailures(): Promise<void> {
  class TestResponse extends PassThrough {
    headersSent = false;
    headers: Record<string, string> = {};
    set(name: string | Record<string, string>, value?: string): this {
      Object.assign(this.headers, typeof name === "string" ? { [name]: value } : name);
      return this;
    }
    status(_code: number): this { return this; }
    override write(chunk: any, ...args: any[]): boolean {
      this.headersSent = true;
      return super.write(chunk, ...args as []);
    }
  }
  const request = { method: "GET", headers: {}, aborted: false } as Request;
  const response = () => {
    const res = new TestResponse();
    res.resume();
    return res;
  };
  // Check the actual positioned read, not only the parser's arithmetic.
  const large = response();
  const offset = 2 ** 32 + 7;
  const largeFile = {
    read: async (buffer: Buffer, _: number, count: number, position: number) => {
      assert.equal(position, offset);
      assert.equal(count, 1);
      buffer[0] = 42;
      return { bytesRead: 1, buffer };
    },
  } as unknown as FileHandle;
  await sendMapPackage({ method: "GET", headers: { range: `bytes=${offset}-` } } as Request,
    large as unknown as Response, largeFile, offset + 1, "a".repeat(64));
  assert.equal(large.headers["Content-Range"], `bytes ${offset}-${offset}/${offset + 1}`);

  const failedRead = {
    read: async () => { throw Object.assign(new Error("disk read failed"), { code: "EIO" }); }
  } as unknown as FileHandle;
  const initial = response();
  await assert.rejects(sendMapPackage(request, initial as unknown as Response, failedRead, 8, "a".repeat(64)), /disk read failed/);
  assert.equal(initial.headersSent, false);
  assert.equal(initial.destroyed, false);
  initial.destroy();

  const shortFile = {
    read: async (buffer: Buffer) => { buffer[0] = 1; return { bytesRead: 1, buffer }; },
    createReadStream: () => Readable.from([])
  } as unknown as FileHandle;
  const short = response();
  await assert.rejects(sendMapPackage(request, short as unknown as Response, shortFile, 8, "a".repeat(64)), /ended before/);
  assert.equal(short.headersSent, true);

  const abortRequest = { method: "GET", headers: {}, aborted: false };
  const aborted = response();
  aborted.once("data", () => {
    abortRequest.aborted = true;
    aborted.destroy();
  });
  const pendingFile = {
    read: async (buffer: Buffer) => { buffer[0] = 1; return { bytesRead: 1, buffer }; },
    createReadStream: () => new Readable({ read() {} })
  } as unknown as FileHandle;
  await assert.rejects(
    sendMapPackage(abortRequest as Request, aborted as unknown as Response, pendingFile, 8, "a".repeat(64)),
    PackageClientDisconnected
  );
}

export async function checkRangeResponses(url: string, cookie: string, bytes: Buffer, digest: string): Promise<void> {
  await checkStreamFailures();
  const etag = `"${digest}"`;
  const request = (range?: string, ifRange?: string, method = "GET") => fetch(url, {
    method, headers: { cookie, ...(range ? { range } : {}), ...(ifRange ? { "if-range": ifRange } : {}) }
  });
  const full = await request();
  assert.equal(full.status, 200); assert.equal(full.headers.get("etag"), etag);
  assert.equal(full.headers.get("accept-ranges"), "bytes");
  assert.deepEqual(Buffer.from(await full.arrayBuffer()), bytes);
  const head = await request("bytes=0-0", undefined, "HEAD");
  assert.equal(head.status, 200); assert.equal(head.headers.get("content-length"), String(bytes.length));
  const halves = await Promise.all(["bytes=0-4", "bytes=5-"].map(async range => {
    const part = await request(range);
    assert.equal(part.status, 206);
    assert.equal(part.headers.get("etag"), etag);
    return Buffer.from(await part.arrayBuffer());
  }));
  assert.equal(createHash("sha256").update(Buffer.concat(halves)).digest("hex"), digest);
  assert.equal(await head.text(), "");
  assert.equal(head.headers.get("etag"), etag);
  for (const [range, start, end] of [["bytes=0-0", 0, 0], ["bytes=5-", 5, bytes.length - 1], ["bytes=-3", bytes.length - 3, bytes.length - 1], [`bytes=${bytes.length - 2}-999`, bytes.length - 2, bytes.length - 1]] as const) {
    const response = await request(range, etag);
    assert.equal(response.status, 206); assert.equal(response.headers.get("content-range"), `bytes ${start}-${end}/${bytes.length}`);
    assert.equal(response.headers.get("content-length"), String(end - start + 1));
    assert.equal(response.headers.get("content-encoding"), null);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes.subarray(start, end + 1));
  }
  for (const range of [`bytes=${bytes.length}-`, "bytes=-0"]) {
    const response = await request(range, etag);
    assert.equal(await response.text(), "");
    assert.equal(response.headers.get("content-length"), "0");
    assert.equal(response.status, 416); assert.equal(response.headers.get("content-range"), `bytes */${bytes.length}`);
  }
  for (const [range, validator] of [["bytes=0-1", "Wed, 21 Oct 2015 07:28:00 GMT"], ["bytes=bad", undefined], ["bytes=0-1", "\"old\""], ["bytes=0-1", `W/${etag}`], ["bytes=1-0", undefined], ["bytes=0-1,3-4", undefined], ["items=0-1", undefined]] as const) {
    const response = await request(range, validator); assert.equal(response.status, 200);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
  }
  assert.deepEqual(parsePackageRange("bytes=4294967296-999999999999999999999999", 4294967300), { start: 4294967296, end: 4294967299 });
}

export async function checkPackageDenied(url: string, status: number, cookie?: string) {
  for (const method of ["GET", "HEAD"]) {
    const response = await fetch(url, {
      method, headers: { range: "bytes=999999999-", ...(cookie ? { cookie } : {}) }
    });
    assert.equal(response.status, status);
    assert(response.headers.get("x-lis-request-id"));
    assert.equal(response.headers.get("content-range"), null);
    assert.equal(response.headers.get("accept-ranges"), null);
    assert.doesNotMatch(response.headers.get("etag") ?? "", /^"[a-f0-9]{64}"$/);
    assert.match(response.headers.get("content-type") ?? "", /^application\/json/);
    if (method === "HEAD") assert.equal(await response.text(), "");
    else await response.json();
  }
}
