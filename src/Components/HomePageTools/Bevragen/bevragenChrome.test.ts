import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Bevragen chrome", () => {
  it("keeps the content title, unavailable message, and status role", () => {
    const source = readSrc("Components/HomePageTools/Bevragen/index.tsx");
    const content = readSrc("constants/content.json");

    expect(content).toContain("Gegevens van de kaartlagen bevragen");
    expect(source).toContain("content.layout.tabHeaders.bevragen");
    expect(source).toContain("Deze functie is nog niet beschikbaar");
    expect(source).toContain("legels / kaartlagen");
    expect(source).toContain('role="status"');
  });

  it("raises the placeholder to 16 px token type on a white bordered card", () => {
    const source = readSrc("Components/HomePageTools/Bevragen/index.tsx");

    expect(source).toContain("text-sm");
    expect(source).toContain("rounded-card");
    expect(source).toContain("border-shell-border");
    expect(source).toMatch(/text-shell-text|text-text/);
    expect(source).toMatch(/text-shell-caption|text-muted|text-shell-label/);
    expect(source).not.toContain("text-[12px]");
    expect(source).not.toContain("text-gray-600");
    expect(source).not.toContain("text-gray-800");
  });
});
