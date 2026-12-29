import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Devices updates chrome", () => {
  it("keeps English table copy and the existing loading, empty, and action states", () => {
    const source = readSrc("Components/DevicesUpdatesPage/index.tsx");

    expect(source).toContain("Device Updates");
    expect(source).toContain("Loading devices...");
    expect(source).toContain("No Getac devices registered yet.");
    expect(source).toContain("Reset");
    expect(source).toContain("Check Status");
    expect(source).toContain("Checking...");
    expect(source).toContain("Update");
    expect(source).toContain("Updating...");
    expect(source).toContain("overflow-x-auto");
  });

  it("uses an English unauthorized gate on the admin token surface", () => {
    const source = readSrc("Components/DevicesUpdatesPage/index.tsx");

    expect(source).toContain("You are not authorized to view this page.");
    expect(source).not.toContain("U bent niet geautoriseerd");
    expect(source).toContain("bg-surface");
    expect(source).not.toContain("bg-gray-50");
    expect(source).not.toContain("text-gray-700");
  });

  it("maps the page, table, and error banner onto LIS tokens without a card shadow", () => {
    const source = readSrc("Components/DevicesUpdatesPage/index.tsx");

    expect(source).toMatch(/text-danger|border-danger|bg-danger/);
    expect(source).not.toContain("bg-red-50");
    expect(source).not.toContain("text-red-700");
    expect(source).not.toContain("text-red-600");
    expect(source).toMatch(/rounded-panel|rounded-card/);
    expect(source).toMatch(/border-border|border-shell-border/);
    expect(source).toContain("bg-white");
    expect(source).not.toContain("shadow-sm");
    expect(source).not.toContain("rounded-xl");
    expect(source).not.toContain("divide-gray-200");
    expect(source).not.toContain("divide-gray-100");
    expect(source).not.toContain("text-gray-900");
    expect(source).not.toContain("text-gray-600");
    expect(source).not.toContain("text-gray-500");
  });

  it("keeps compact row actions on token colors, 8 px radius, and visible focus", () => {
    const source = readSrc("Components/DevicesUpdatesPage/index.tsx");

    expect(source).toContain("text-xs");
    expect(source).toContain("rounded-control");
    expect(source).toContain("focus-visible");
    expect(source).not.toContain("bg-amber-100");
    expect(source).not.toContain("bg-gray-100");
    expect(source).not.toContain("bg-blue-700");
    expect(source).not.toContain("rounded-md");
  });

  it("uses tabular numbers for pending counts and device times", () => {
    const source = readSrc("Components/DevicesUpdatesPage/index.tsx");

    expect(source).toContain("pending_update_count");
    expect(source).toContain("last_checked_at");
    expect(source).toContain("last_seen_at");
    expect(source.match(/tabular-nums/g)?.length).toBeGreaterThanOrEqual(3);
  });

  it("keeps Back to LIS on the shared header with a visible focus ring", () => {
    const header = readSrc("Components/Common/AdminPageHeader.tsx");

    expect(header).toContain("Back to LIS");
    expect(header).toContain("focus-visible");
    expect(header).not.toContain("shadow-sm");
  });
});
