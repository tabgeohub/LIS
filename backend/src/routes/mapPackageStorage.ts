import { constants } from "node:fs";
import { lstat, open } from "node:fs/promises";
import path from "node:path";

function isMissing(error: unknown): boolean {
  const { code } = error as NodeJS.ErrnoException;
  return code === "ENOENT" || code === "ELOOP";
}

async function openFile(filePath: string) {
  try {
    if (!(await lstat(filePath)).isFile()) return null;

    const flags = constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0);
    return await open(filePath, flags);
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

export async function readCatalog(catalogPath: string): Promise<Buffer | null> {
  const file = await openFile(catalogPath);
  if (!file) return null;
  try {
    return (await file.stat()).isFile() ? await file.readFile() : null;
  } finally {
    await file.close();
  }
}

export async function openVersionedPackage(packagesPath: string, sha256: string, filename: string) {
  const versionPath = path.join(packagesPath, sha256);
  try {
    if (!(await lstat(packagesPath)).isDirectory() || !(await lstat(versionPath)).isDirectory()) return null;
    return await openFile(path.join(versionPath, filename));
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}
