import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  addPointCoordinatePairClass,
  canLayoutCoordinatePairInTwoColumns,
} from "Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome";
import {
  enrichedAddPointBodyClass,
  enrichedAddPointCoordinateCardClass,
  enrichedAddPointCoordinateFieldClass,
  enrichedAddPointCoordinateLabelClass,
  enrichedAddPointCoordinatePairClass,
  enrichedAddPointErrorClass,
  enrichedAddPointFooterClass,
  enrichedAddPointInstructionClass,
  enrichedAddPointSelectedClass,
  enrichedAddPointSelectedSummaryClass,
  enrichedAddPointShellClass,
  enrichedAddPointStatusClass,
  enrichedAddPointStep3BodyClass,
  enrichedAddPointTileClass,
  enrichedAddPointTileIdleClass,
  enrichedAddPointTileSelectedClass,
  enrichedAddPointWarningClass,
} from "./enrichedAddPointChrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Aandachtspunt aanmaken chrome", () => {
  it("raises tiles, instructions, status, warnings, and coordinates to 16 px", () => {
    expect(enrichedAddPointTileClass).toContain("text-sm");
    expect(enrichedAddPointTileClass).toContain("rounded-control");
    expect(enrichedAddPointTileClass).not.toContain("text-[13px]");
    expect(enrichedAddPointTileClass).not.toContain("rounded-lg");
    expect(enrichedAddPointInstructionClass).toContain("text-sm");
    expect(enrichedAddPointInstructionClass).not.toContain("text-[13px]");
    expect(enrichedAddPointStatusClass).toContain("text-sm");
    expect(enrichedAddPointStatusClass).not.toContain("text-xs");
    expect(enrichedAddPointWarningClass).toContain("text-sm");
    expect(enrichedAddPointSelectedClass).toContain("text-sm");
    expect(enrichedAddPointSelectedSummaryClass).toContain("text-sm");
    expect(enrichedAddPointSelectedSummaryClass).toContain("tabular-nums");
    expect(enrichedAddPointSelectedSummaryClass).not.toContain("text-xs");
    expect(enrichedAddPointErrorClass).toContain("text-sm");
    expect(enrichedAddPointErrorClass).toContain("text-shell-danger");
    expect(enrichedAddPointErrorClass).not.toContain("text-xs");
    expect(enrichedAddPointErrorClass).not.toContain("text-red-500");
  });

  it("uses token borders and selected fills while keeping the blue icon", () => {
    expect(enrichedAddPointTileIdleClass).toContain("border-shell-border");
    expect(enrichedAddPointTileIdleClass).not.toContain("border-slate-200");
    expect(enrichedAddPointTileSelectedClass).toMatch(
      /shell-selected|primary-muted/
    );
    expect(enrichedAddPointTileSelectedClass).not.toContain("bg-blue-50");

    const step1 = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/index.tsx"
    );
    expect(step1).toContain("text-primary");
    expect(step1).toContain("Op de kaart");
    expect(step1).toContain("Coördinaten");
    expect(step1).toContain("enrichedAddPointTileClass");
  });

  it("puts the coordinate system and active pair in one card with a 132 px minimum", () => {
    expect(enrichedAddPointCoordinateCardClass).toContain("rounded-card");
    expect(enrichedAddPointCoordinateCardClass).toContain("border-shell-border");
    expect(enrichedAddPointCoordinateCardClass).toContain("bg-white");
    expect(enrichedAddPointCoordinateLabelClass).toContain("text-sm");
    expect(enrichedAddPointCoordinateLabelClass).toContain("font-medium");
    expect(enrichedAddPointCoordinateFieldClass).toContain("inputClass");
    expect(enrichedAddPointCoordinateFieldClass).toContain("tabular-nums");
    expect(enrichedAddPointCoordinatePairClass).toBe(addPointCoordinatePairClass);
    expect(enrichedAddPointCoordinatePairClass).toContain(
      "minmax(min(100%,132px)"
    );
    expect(canLayoutCoordinatePairInTwoColumns(271)).toBe(false);
    expect(canLayoutCoordinatePairInTwoColumns(272)).toBe(true);

    const coords = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step2/CoordinatesInput.tsx"
    );
    expect(coords).toContain("enrichedAddPointCoordinateCardClass");
    expect(coords).toContain("enrichedAddPointCoordinatePairClass");
    expect(coords).toContain("labelClass");
    expect(coords).not.toContain("text-[13px]");
    expect(coords).not.toContain("minmax(min(100%,116px)");
  });

  it("stacks 16 px labels on coordinate and detail fields", () => {
    const details = readSrc("Components/Common/AandachtspuntDetailsFields.tsx");
    const form = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Form.tsx"
    );
    const omschrijving = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Omschrijving.tsx"
    );

    expect(form).toContain("stacked");
    expect(omschrijving).toContain("stacked");
    expect(details).toContain("stacked");
    expect(details).toContain("stacked={stacked}");
    expect(omschrijving).toContain("enrichedAddPointErrorClass");
    expect(omschrijving).not.toContain("text-red-500");
    expect(omschrijving).not.toContain("text-xs");
  });

  it("keeps the details footer outside the scroll body with Vorige left", () => {
    expect(enrichedAddPointShellClass).toContain("h-full");
    expect(enrichedAddPointShellClass).toContain("min-h-0");
    expect(enrichedAddPointShellClass).toContain("flex-col");
    expect(enrichedAddPointBodyClass).toContain("overflow-y-auto");
    expect(enrichedAddPointFooterClass).toContain("border-t");
    expect(enrichedAddPointFooterClass).toContain("p-3");
    expect(enrichedAddPointStep3BodyClass).toContain("overflow-y-auto");
    expect(enrichedAddPointStep3BodyClass).not.toContain("max-h-[97%]");

    const step3 = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/index.tsx"
    );
    const buttons = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Buttons.tsx"
    );
    const root = readSrc("Components/Voorbereiding/EnrichedAddPoint/index.tsx");
    const mapLocation = readSrc(
      "Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/MapLocation.tsx"
    );

    expect(root).toContain("enrichedAddPointShellClass");
    expect(step3).toContain("enrichedAddPointStep3BodyClass");
    expect(step3).toContain("<Buttons");
    expect(step3.indexOf("<Buttons")).toBeGreaterThan(
      step3.indexOf("enrichedAddPointStep3BodyClass")
    );
    expect(step3).not.toContain("max-h-[97%]");
    expect(buttons).toContain("labels.vorige");
    expect(buttons).toContain('"Coördinaten"');
    expect(buttons).toContain("labels.opslaan");
    expect(buttons).toContain("labels.annuleren");
    expect(buttons.indexOf("labels.vorige")).toBeLessThan(
      buttons.indexOf('"Coördinaten"')
    );
    expect(mapLocation).toContain("enrichedAddPointInstructionClass");
    expect(mapLocation).toContain("enrichedAddPointStatusClass");
    expect(mapLocation).not.toContain("text-[13px]");
    expect(mapLocation).not.toContain("text-xs");
  });
});
