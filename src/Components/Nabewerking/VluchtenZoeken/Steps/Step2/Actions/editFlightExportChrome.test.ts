import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../../../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Vlucht bewerken and Vliegroute exporteren chrome", () => {
  it("uses 10 px grouped flight and export cards", () => {
    const form = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight/FormElements.tsx"
    );
    const exportForm = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren/index.tsx"
    );

    expect(form).toContain("rounded-card");
    expect(form).not.toContain("rounded-lg");
    expect(exportForm).toContain("rounded-card");
    expect(exportForm).not.toContain("rounded-lg");
  });

  it("stacks 16 px labels above full-width 40 px fields", () => {
    const form = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight/FormElements.tsx"
    );

    expect(form).toContain("stacked");
    expect(form).not.toContain("[&>div]:flex");
    expect(form).toContain("InputComp");
  });

  it("keeps titles, footer order, and the primary save or export action", () => {
    const buttons = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight/Buttons.tsx"
    );
    const exportForm = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren/index.tsx"
    );

    expect(buttons).toContain("primary-button");
    expect(buttons.indexOf("labels.vorige")).toBeLessThan(
      buttons.indexOf("labels.annuleren")
    );
    expect(buttons.indexOf("labels.annuleren")).toBeLessThan(
      buttons.indexOf("labels.opslaan")
    );
    expect(exportForm).toContain("primary-button");
    expect(exportForm.indexOf("{content.common.vorige}")).toBeLessThan(
      exportForm.lastIndexOf("exportText.buttons.export")
    );
    expect(exportForm).toContain("Bezig met exporteren...");
    expect(exportForm).toContain("exportText.errors.noPath");
  });
});
