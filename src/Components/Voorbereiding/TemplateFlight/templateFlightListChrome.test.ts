import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { templateFlightStep1IconTileClass } from "./templateFlightStep1Chrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Vluchten-template list chrome", () => {
  it("keeps the name-step tile on the muted primary fill", () => {
    expect(templateFlightStep1IconTileClass).toContain("size-10");
    expect(templateFlightStep1IconTileClass).toContain("bg-primary-muted");
    expect(templateFlightStep1IconTileClass).toContain("text-primary");
    expect(templateFlightStep1IconTileClass).not.toContain("bg-blue-50");
  });

  it("confirms template item selection uses 16 px titles, metadata, filters, and counts", () => {
    const featureCard = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx"
    );
    const header = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/Header.tsx"
    );
    const select = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx"
    );
    const selection = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureSelection.tsx"
    );

    expect(featureCard).toContain("text-sm");
    expect(featureCard).not.toContain("text-xs");
    expect(header).toContain("text-sm");
    expect(header).toContain("min-h-9");
    expect(header).not.toContain("text-xs");
    expect(header).not.toContain("min-h-8");
    expect(select).toContain("text-sm");
    expect(select).toContain("min-h-9");
    expect(select).not.toContain("text-xs");
    expect(select).not.toContain("min-h-8");

    const headerIndex = selection.indexOf("<Header");
    const selectIndex = selection.indexOf("<SelectButtons");
    const listIndex = selection.indexOf("flight-plan-list");
    const footerIndex = selection.indexOf("{props.footer}");
    expect(headerIndex).toBeGreaterThan(-1);
    expect(selectIndex).toBeGreaterThan(headerIndex);
    expect(listIndex).toBeGreaterThan(selectIndex);
    expect(footerIndex).toBeGreaterThan(listIndex);
  });

  it("keeps Vorige left on later template steps", () => {
    const step2 = readSrc(
      "Components/Voorbereiding/TemplateFlight/Steps/Step2/Buttons.tsx"
    );
    const step3 = readSrc(
      "Components/Voorbereiding/TemplateFlight/Steps/Step3/Buttons.tsx"
    );

    expect(step2.indexOf("labels.vorige")).toBeLessThan(
      step2.indexOf("labels.annuleren")
    );
    expect(step3.indexOf("labels.vorige")).toBeLessThan(
      step3.indexOf("labels.annuleren")
    );
    expect(step2).toContain('variant: "secondary"');
    expect(step3).toContain("labels.vorige");
  });
});
