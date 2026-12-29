import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FilterCard } from "./FilterPanelChrome";
import {
  PANEL_ACTION_ROW_CLASS,
  WIZARD_BUTTON_BAR_CLASS,
} from "./Wizard/wizardButtonBarClass";
import content from "../../constants/content.json";

const srcRoot = path.resolve(__dirname, "../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

function cssBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  expect(start).toBeGreaterThan(-1);
  const end = css.indexOf("}", start);
  return css.slice(start, end);
}

describe("shared chrome tokens", () => {
  it("restyles flight-plan cards to 10 px radius, shell borders, and selected tokens", () => {
    const css = readSrc("index.css");
    const card = cssBlock(css, ".flight-plan-card");
    const hover = cssBlock(css, ".flight-plan-card:hover");
    const selected = cssBlock(css, '.flight-plan-card[data-selected="true"]');
    const focus = cssBlock(css, ".flight-plan-card:has(> input:focus-visible)");

    expect(card).toContain("rounded-card");
    expect(card).toContain("border-shell-border");
    expect(card).not.toContain("rounded-lg");
    expect(card).not.toContain("border-slate-200");
    expect(hover).toContain("bg-shell-hover");
    expect(hover).not.toContain("border-blue-300");
    expect(hover).not.toContain("bg-blue-50/40");
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("border-primary");
    expect(selected).not.toContain("bg-blue-50");
    expect(focus).toContain("outline-primary");
  });

  it("raises FeatureCard metadata to 16 px and uses the shared checkbox", () => {
    const source = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx"
    );

    expect(source).toContain("checkboxClass");
    expect(source).toContain("text-sm");
    expect(source).toContain("min-h-10");
    expect(source).not.toContain("accent-primary");
    expect(source).not.toMatch(
      /flex min-w-0 flex-1 flex-col gap-1 text-xs text-slate-600/
    );
  });

  it("raises flight-plan list filters and bulk select to 16 px with 36 px targets", () => {
    const header = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/Header.tsx"
    );
    const select = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx"
    );

    expect(header).toContain("min-h-9");
    expect(header).toContain("text-sm");
    expect(header).not.toContain("min-h-8");
    expect(header).not.toContain("text-xs");
    expect(select).toContain("checkboxClass");
    expect(select).toContain("text-sm");
    expect(select).toContain("min-h-9");
    expect(select).not.toContain("text-xs");
    expect(select).not.toContain("min-h-8");
    expect(select).not.toContain("accent-primary");
  });

  it("restyles result-list search to 8 px token borders and a visible filter focus ring", () => {
    const source = readSrc("Components/Common/ScrollButtonsLayout.tsx");

    expect(source).toContain("rounded-control");
    expect(source).toContain("border-shell-border");
    expect(source).toContain("focus-visible:outline");
    expect(source).not.toContain("rounded-md border-slate-300");
  });

  it("restyles default point rows to 16 px details, a 16 px checkbox, and a focusable control", () => {
    const source = readSrc("Components/Common/PointItem/DefaultPointItem.tsx");

    expect(source).toContain("checkboxClass");
    expect(source).toContain("text-sm");
    expect(source).toContain("border-shell-border");
    expect(source).toMatch(/<button[\s\S]*focus-visible/);
    expect(source).not.toContain("text-xs");
    expect(source).not.toContain("size-3");
    expect(source).not.toContain("bg-gray-200");
    expect(source).not.toContain("shadow-sm");
  });

  it("raises the flight-plan picker warning onto the 16 px warning card", () => {
    const source = readSrc("Components/Common/FlightPlanPicker.tsx");

    expect(source).toContain("text-sm");
    expect(source).toContain("bg-[#FFFBEB]");
    expect(source).toContain("border-[#FDE68A]");
    expect(source).toContain("text-[#78350F]");
    expect(source).not.toContain("text-xs leading-5 text-amber-900");
  });

  it("raises feature-layer popup labels and the map warning banner to 16 px", () => {
    const popup = readSrc(
      "Components/HomePage/Body/Common/FeatureLayerPopup/index.tsx"
    );
    const banner = readSrc(
      "Components/HomePage/Body/MapViewComp/MapTopMessageBanner.tsx"
    );

    expect(popup).toContain("text-sm font-medium text-text-muted");
    expect(popup).toContain("break-words text-sm text-text");
    expect(popup).not.toContain("text-xs font-medium text-text-muted");
    expect(popup).not.toContain("break-words text-xs text-text");
    expect(banner).toContain("text-sm");
    expect(banner).toContain("text-text");
    expect(banner).not.toContain("text-[12px]");
  });

  it("uses Dutch workflow labels for update and WGS84 coordinates", () => {
    expect(content.common.update).toBe("Bijwerken");
    expect(content.voorbereiding.aandachtspuntAanmaken.step3.long).toBe(
      "Lengtegraad"
    );
    expect(content.voorbereiding.aandachtspuntAanmaken.step3.lat).toBe(
      "Breedtegraad"
    );
    expect(
      content.voorbereiding.vluchtplanInformatie.addPointStep.step2.long
    ).toBe("Lengtegraad");
    expect(
      content.voorbereiding.vluchtplanInformatie.addPointStep.step2.lat
    ).toBe("Breedtegraad");
  });

  it("uses 10 px radius on shared filter cards", () => {
    const source = readSrc("Components/Common/FilterPanelChrome.tsx");

    expect(source).toContain("rounded-card");
    expect(source).not.toContain("rounded-lg");
    expect(FilterCard).toBeTypeOf("function");
  });

  it("keeps wizard footer wrappers at the inherited 16 px button size", () => {
    expect(WIZARD_BUTTON_BAR_CLASS).not.toContain("text-[12px]");
    expect(PANEL_ACTION_ROW_CLASS).not.toContain("text-[12px]");
    expect(WIZARD_BUTTON_BAR_CLASS).toContain("border-t");
    expect(PANEL_ACTION_ROW_CLASS).toContain("justify-end");
  });
});
