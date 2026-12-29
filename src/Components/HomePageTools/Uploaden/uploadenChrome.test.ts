import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Uploaden chrome", () => {
  it("presents instructions in a 16 px white card with a shell border", () => {
    const source = readSrc("Components/HomePageTools/Uploaden/Step1/index.tsx");

    expect(source).toContain("Kies bestanden om te uploaden");
    expect(source).toContain("Ondersteunde bestandsformaten");
    expect(source).toContain(".csv, .xlsx, .kml, .shp, .gpx");
    expect(source).toContain("rounded-card");
    expect(source).toContain("border-shell-border");
    expect(source).toContain("text-sm");
    expect(source).not.toContain("text-gray-700");
    expect(source).not.toContain("font-bold text-black");
    expect(source).not.toContain("border-2 border-black");
    expect(source).not.toContain("border-2 border-gray-300");
  });

  it("keeps the performance note on the warning-card tokens", () => {
    const source = readSrc("Components/HomePageTools/Uploaden/Step1/index.tsx");

    expect(source).toContain("Opmerking");
    expect(source).toContain("browserperformance");
    expect(source).toContain("bg-[#FFFBEB]");
    expect(source).toContain("border-[#FDE68A]");
    expect(source).toContain("text-[#78350F]");
  });

  it("labels the file control and uses the shared field chrome", () => {
    const source = readSrc("Components/HomePageTools/Uploaden/Step1/index.tsx");

    expect(source).toContain('htmlFor="upload-file"');
    expect(source).toContain("labelClass");
    expect(source).toContain("inputClass");
    expect(source).toContain('id="upload-file"');
    expect(source).toContain(".csv,.xlsx,.kml,.shp,.gpx,.zip");
    expect(source).not.toContain('aria-label="Bestand uploaden"');
  });

  it("shows the chosen file and invalid-file feedback in text", () => {
    const source = readSrc("Components/HomePageTools/Uploaden/Step1/index.tsx");

    expect(source).toMatch(/selectedFile|fileName|chosenFile/);
    expect(source).toContain("text-shell-danger");
    expect(source).toMatch(/niet ondersteund|ongeldig/i);
  });
});
