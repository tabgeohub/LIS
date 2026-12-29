import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Aandachtspunten verwijderen chrome", () => {
  it("raises counts, footer text, and the selected name to 16 px", () => {
    const header = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Header.tsx"
    );
    const buttons = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Buttons.tsx"
    );

    expect(header).toContain("text-sm");
    expect(header).toContain("tabular-nums");
    expect(header).not.toContain("text-xs");
    expect(header).not.toContain("min-h-8");
    expect(buttons).toContain("text-sm");
    expect(buttons).not.toContain("text-[13px]");
    expect(buttons).not.toContain("text-xs");
  });

  it("uses 16 px radios and 36 px row icon buttons", () => {
    const row = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/SinglePoint.tsx"
    );
    const actions = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/ActionButtons.tsx"
    );

    expect(row).toContain("size-4");
    expect(row).not.toContain("size-3.5");
    expect(actions).toContain("size-9");
    expect(actions).not.toContain("size-8");
  });

  it("restyles the more menu to 10 px radius, jubilation shadow, and 44 px rows", () => {
    const actions = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/ActionButtons.tsx"
    );
    const css = readSrc("index.css");
    const start = css.indexOf(".point-menu-item {");
    const item = css.slice(start, css.indexOf("}", start));

    expect(actions).toContain("rounded-card");
    expect(actions).toContain("shadow-jubilation");
    expect(actions).toContain("text-sm");
    expect(actions).toContain("btns.waarnemingenBekijken");
    expect(actions).toContain("Toevoegen aan vluchtplan");
    expect(actions).not.toContain("text-[13px]");
    expect(actions).not.toContain("shadow-sm");
    expect(item).toContain("min-h-11");
    expect(item).toContain("text-sm");
    expect(item).not.toContain("min-h-9");
  });

  it("uses token loading colors and Dutch coordinate labels on edit", () => {
    const loading = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step1/Loading.tsx"
    );
    const coords = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step2/Step2Sub2.tsx"
    );
    const confirm = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/ConfirmationModal.tsx"
    );

    expect(loading).toContain("text-primary");
    expect(loading).toContain("text-shell-label");
    expect(loading).not.toContain("bg-gray-100");
    expect(loading).not.toContain("text-blue-500");
    expect(loading).not.toContain("text-gray-500");
    expect(coords).toContain("Lengtegraad");
    expect(coords).toContain("Breedtegraad");
    expect(coords).not.toContain('label="Longitude"');
    expect(coords).not.toContain('label="Latitude"');
    const buttons = readSrc(
      "Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Buttons.tsx"
    );

    expect(confirm).toContain("selectedPoint?.omschrijving");
    expect(buttons).toContain("danger-button");
  });
});
