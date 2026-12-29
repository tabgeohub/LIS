import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import content from "../../../constants/content.json";
import { vluchtenZoekenEmptyMessage } from "./vluchtenZoekenEmptyMessage";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

function cssBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  expect(start).toBeGreaterThan(-1);
  const end = css.indexOf("}", start);
  return css.slice(start, end);
}

describe("Vluchten zoeken chrome", () => {
  it("raises empty-state copy to 16 px and distinguishes filtered empty lists", () => {
    const step1 = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step1/index.tsx"
    );

    expect(content.nabewerking.vluchtenZoeken.step1.noPlans).toBe(
      "Er zijn geen vluchtplannen om te bekijken."
    );
    expect(content.nabewerking.vluchtenZoeken.step1.noFilteredPlans).toBe(
      "Er zijn geen vluchtplannen die aan de filters voldoen."
    );
    expect(step1).toContain("text-sm");
    expect(step1).toContain("vluchtenZoekenEmptyMessage");
    expect(step1).not.toContain("text-[12px]");
    expect(
      vluchtenZoekenEmptyMessage({
        hasSourcePlans: false,
        hasActiveFilter: false,
        noPlans: content.nabewerking.vluchtenZoeken.step1.noPlans,
        noFilteredPlans:
          content.nabewerking.vluchtenZoeken.step1.noFilteredPlans,
      })
    ).toBe("Er zijn geen vluchtplannen om te bekijken.");
    expect(
      vluchtenZoekenEmptyMessage({
        hasSourcePlans: true,
        hasActiveFilter: true,
        noPlans: content.nabewerking.vluchtenZoeken.step1.noPlans,
        noFilteredPlans:
          content.nabewerking.vluchtenZoeken.step1.noFilteredPlans,
      })
    ).toBe("Er zijn geen vluchtplannen die aan de filters voldoen.");
  });

  it("keeps searchable flight cards on 16 px text, 10 px radius, and token selected fill", () => {
    const css = readSrc("index.css");
    const search = readSrc("Components/Common/ScrollButtonsLayout.tsx");
    const summary = readSrc("Components/Common/flightPlanSummaryChrome.ts");
    const card = cssBlock(css, ".flight-plan-card");
    const selected = cssBlock(css, '.flight-plan-card[data-selected="true"]');

    expect(search).toContain("rounded-control");
    expect(search).toContain("border-shell-border");
    expect(card).toContain("rounded-card");
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("border-primary");
    expect(summary).toContain("text-sm");
  });

  it("uses the overlay shadow on selected-flight loading", () => {
    const step2 = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/index.tsx"
    );

    expect(step2).toContain("shadow-jubilation");
    expect(step2).not.toContain("shadow-sm");
  });

  it("keeps the selected-flight summary, grouped actions, and Vorige on the left", () => {
    const none = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/NoneAction.tsx"
    );
    const buttons = readSrc(
      "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Buttons.tsx"
    );

    expect(none).toContain("FlightPlanSummary");
    expect(buttons).toContain("waarnemingenBtn");
    expect(buttons).toContain("vluchtBewerken");
    expect(buttons).toContain("vliegrouteExporteren");
    expect(buttons.indexOf("labels.vorige")).toBeLessThan(
      buttons.indexOf("labels.annuleren")
    );
  });
});
