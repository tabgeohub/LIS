import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Installations chrome", () => {
  it("keeps the admin layout, English copy, and existing states", () => {
    const page = readSrc("Components/InstallationsPage/index.tsx");
    const card = readSrc("Components/InstallationsPage/LatestInstallerCard.tsx");
    const form = readSrc("Components/InstallationsPage/AdminUploadForm.tsx");

    expect(page).toContain("max-w-4xl");
    expect(page).toContain('title="Installations"');
    expect(page).toContain("Download or replace the desktop installer package.");
    expect(page).toContain("Select an installer file first.");
    expect(card).toContain("Latest installer");
    expect(card).toContain("Loading installer info...");
    expect(card).toContain("No installer uploaded yet.");
    expect(card).toContain("Download installer");
    expect(form).toContain("Admin upload");
    expect(form).toContain("Upload new installer");
    expect(form).toContain("Delete current installer");
    expect(form).toContain("Uploading...");
    expect(form).toContain("Deleting...");
  });

  it("maps the page, cards, and error banner onto LIS admin tokens", () => {
    const page = readSrc("Components/InstallationsPage/index.tsx");
    const card = readSrc("Components/InstallationsPage/LatestInstallerCard.tsx");
    const form = readSrc("Components/InstallationsPage/AdminUploadForm.tsx");

    expect(page).toContain("bg-surface");
    expect(page).not.toContain("bg-gray-50");
    expect(page).toMatch(/text-danger|border-danger|bg-danger/);
    expect(page).not.toContain("border-red-200");
    expect(page).not.toContain("bg-red-50");
    expect(page).not.toContain("text-red-700");

    for (const source of [card, form]) {
      expect(source).toContain("bg-white");
      expect(source).toMatch(/border-border|border-shell-border/);
      expect(source).toMatch(/text-text|text-shell-text/);
      expect(source).not.toContain("rounded-xl");
      expect(source).not.toContain("border-gray-200");
      expect(source).not.toContain("shadow-sm");
      expect(source).not.toContain("text-gray-900");
      expect(source).not.toContain("text-gray-600");
      expect(source).not.toContain("text-gray-700");
    }
  });

  it("uses shared field chrome and keeps the file input labelled", () => {
    const form = readSrc("Components/InstallationsPage/AdminUploadForm.tsx");

    expect(form).toContain("labelClass");
    expect(form).toContain("inputClass");
    expect(form).toContain("Version (optional)");
    expect(form).toContain("Installer file");
    expect(form).toMatch(/htmlFor="installer-file"|htmlFor=\{/);
    expect(form).toContain('id="installer-file"');
    expect(form).not.toContain("border-gray-300");
    expect(form).not.toContain("rounded-md border");
  });

  it("uses primary and danger buttons and tabular upload time", () => {
    const card = readSrc("Components/InstallationsPage/LatestInstallerCard.tsx");
    const form = readSrc("Components/InstallationsPage/AdminUploadForm.tsx");

    expect(card).toContain("primary-button");
    expect(card).toContain("tabular-nums");
    expect(card).not.toContain("bg-blue-700");
    expect(form).toContain("primary-button");
    expect(form).toContain("danger-button");
    expect(form).not.toContain("bg-blue-700");
    expect(form).not.toContain("bg-red-600");
  });

  it("gives Back to LIS a visible focus ring without a card shadow", () => {
    const header = readSrc("Components/Common/AdminPageHeader.tsx");

    expect(header).toContain("Back to LIS");
    expect(header).toContain("focus-visible");
    expect(header).not.toContain("shadow-sm");
    expect(header).not.toContain("ring-gray-300");
    expect(header).not.toContain("text-gray-900");
    expect(header).not.toContain("text-gray-600");
    expect(header).not.toContain("text-gray-700");
  });
});
