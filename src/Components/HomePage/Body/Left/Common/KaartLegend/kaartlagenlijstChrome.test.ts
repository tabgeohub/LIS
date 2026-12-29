import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../../../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Kaartlagenlijst and Ondergrond chrome", () => {
  it("uses 16 px checkboxClass for Ondergrond, layer, and parent visibility", () => {
    const ondergrond = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx"
    );
    const layer = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/LayerItem.tsx"
    );
    const parent = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemCheckbox.tsx"
    );
    const radios = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/BasemapOptionsList.tsx"
    );

    expect(ondergrond).toContain("checkboxClass");
    expect(ondergrond).not.toContain("h-[12px]");
    expect(layer).toContain("checkboxClass");
    expect(parent).toContain("checkboxClass");
    expect(radios).toContain('type="radio"');
    expect(radios).toContain("checkboxClass");
    expect(radios).not.toContain("!h-3");
    expect(radios).not.toContain("!w-3");
  });

  it("makes Ondergrond and layer expand controls real buttons with Dutch names", () => {
    const ondergrond = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx"
    );
    const toggle = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/LayersList/Common/ParentItemToggle.tsx"
    );

    expect(ondergrond).toContain('type="button"');
    expect(ondergrond).toContain("aria-expanded");
    expect(ondergrond).toMatch(/uitklappen|inklappen/);
    expect(ondergrond).toContain("focus-visible");
    expect(ondergrond).not.toContain('className="flex items-center gap-2 w-full cursor-pointer"');

    expect(toggle).toContain('type="button"');
    expect(toggle).toContain("aria-expanded");
    expect(toggle).toContain("aria-label");
    expect(toggle).toMatch(/uitklappen|inklappen/);
    expect(toggle).toContain("focus-visible");
  });

  it("uses shell caption and border tokens on the Ondergrond chevron", () => {
    const ondergrond = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx"
    );

    expect(ondergrond).toMatch(/text-shell-caption|border-shell-caption|border-shell-border/);
    expect(ondergrond).not.toContain("text-gray-400");
    expect(ondergrond).not.toContain("border-gray-400");
  });

  it("uses Ondergrond wording for the widget fallback, panel heading, and thumbnail alt", () => {
    const widget = readSrc("Components/HomePage/Body/MapViewComp/BasemapWidget.tsx");
    const panel = readSrc("Components/HomePage/Body/MapViewComp/BasemapWidgetPanel.tsx");
    const radios = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/BasemapOptionsList.tsx"
    );

    expect(widget).toContain("Ondergrond");
    expect(widget).not.toContain('"Basemap"');
    expect(panel).toContain("Ondergrond");
    expect(panel).not.toContain(">Basemap<");
    expect(radios).toMatch(/Ondergrond/);
    expect(radios).not.toContain("preview");
  });

  it("keeps Kaartlagenlijst captions at 16 px and the selected basemap fill", () => {
    const head = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/Head.tsx"
    );
    const radios = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/BasemapOptionsList.tsx"
    );
    const ondergrond = readSrc(
      "Components/HomePage/Body/Left/Common/KaartLegend/OndergrondHeader.tsx"
    );

    expect(head).toContain("Kaartlagenlijst");
    expect(radios).toContain("text-sm");
    expect(radios).toContain("bg-shell-selected");
    expect(ondergrond).toContain("text-sm");
    expect(ondergrond).toContain("Ondergrond");
  });
});
