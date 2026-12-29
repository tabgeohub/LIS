import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Geometrie bewerken chrome", () => {
  it("restyles search to 8 px radius and token borders", () => {
    const header = readSrc("Components/HomePageTools/EditGeometry/Header.tsx");

    expect(header).toContain("rounded-control");
    expect(header).toContain("border-border");
    expect(header).not.toContain("border-slate-200");
    expect(header).not.toContain("rounded-md border-slate-300");
    expect(header).not.toContain("text-slate-500");
  });

  it("uses rounded-card, shell borders, and token muted text on form cards", () => {
    const body = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditFormBody.tsx"
    );
    const points = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditGeometryPointsList.tsx"
    );
    const panel = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditGeometryPointPanel/index.tsx"
    );
    const list = readSrc(
      "Components/HomePageTools/EditGeometry/SingleGeometry.tsx"
    );

    expect(body).toContain("rounded-card");
    expect(body).toContain("border-shell-border");
    expect(body).toContain("text-shell-caption");
    expect(body).not.toContain("rounded-lg");
    expect(body).not.toContain("bg-slate-50");
    expect(body).not.toContain("text-gray-400");
    expect(points).toContain("rounded-card");
    expect(points).not.toContain("rounded-lg");
    expect(panel).toContain("rounded-card");
    expect(panel).not.toContain("rounded-lg");
    expect(list).toContain("Veelhoek");
    expect(list).toContain("Lijn");
  });

  it("groups Annuleren with the right-hand actions and keeps Opslaan primary", () => {
    const footer = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditFormFooter.tsx"
    );
    const screens = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditFormScreens.tsx"
    );
    const wgs = readSrc(
      "Components/HomePageTools/EditGeometry/EditForm/EditGeometryPointPanel/Wgs84Fields.tsx"
    );

    expect(footer).toContain("ml-auto");
    expect(footer).toContain("quiet-button");
    expect(footer).toContain("primary-button");
    expect(footer.indexOf("annulerenLabel")).toBeLessThan(
      footer.indexOf("opslaanLabel")
    );
    expect(screens).toContain("mr-auto");
    expect(screens).toContain("Bijwerken...");
    expect(screens).not.toContain("Updaten...");
    expect(wgs).toContain("Lengtegraad");
    expect(wgs).toContain("Breedtegraad");
  });
});
