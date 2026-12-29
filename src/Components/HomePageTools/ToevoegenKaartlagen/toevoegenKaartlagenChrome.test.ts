import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Toevoegen kaartlagen chrome", () => {
  it("raises instruction, label, and hint copy to 16 px and keeps the Dutch wording", () => {
    const source = readSrc(
      "Components/HomePageTools/ToevoegenKaartlagen/Step1/index.tsx"
    );

    expect(source).toContain("Zoek naar een mapserrice");
    expect(source).toContain(
      "https://servicenaam/arcgis/rest/services/foldernaam/mapservicenaam/MapServer"
    );
    expect(source).toContain("Zoeken naar kaartlagen");
    expect(source).toContain("HTTP lagen worden niet opgenomen");
    expect(source).toContain("text-sm");
    expect(source).not.toContain("text-[12px]");
  });

  it("stacks a 16 px label above a full-width shared search field", () => {
    const source = readSrc(
      "Components/HomePageTools/ToevoegenKaartlagen/Step1/index.tsx"
    );

    expect(source).toContain("labelClass");
    expect(source).toContain("inputClass");
    expect(source).toContain('htmlFor="kaartlagen-zoeken"');
    expect(source).toContain('id="kaartlagen-zoeken"');
    expect(source).not.toContain("rounded-md");
    expect(source).not.toContain("border-gray-200");
    expect(source).not.toContain("border-[1px]");
  });

  it("keeps Zoeken as the principal action and Annuleren as the secondary action", () => {
    const buttons = readSrc(
      "Components/HomePageTools/ToevoegenKaartlagen/Step1/Buttons.tsx"
    );

    expect(buttons).toContain("Zoeken");
    expect(buttons).toContain("labels.annuleren");
    expect(buttons).toMatch(/WIZARD_BUTTON_BAR_CLASS|primary-button/);
    expect(buttons).not.toContain("gap-x-1 p-2");
  });
});
