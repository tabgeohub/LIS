import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  flightPlanCreateBodyClass,
  flightPlanCreateChoiceClass,
  flightPlanCreateChoiceDescriptionClass,
  flightPlanCreateErrorClass,
  flightPlanCreateFooterClass,
  flightPlanCreateImportStatusClass,
  flightPlanCreateSearchClass,
  flightPlanCreateShellClass,
} from "./flightPlanCreateChrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Vluchtplan aanmaken chrome", () => {
  it("stacks 16 px labels above full-width 40 px step 1 fields", () => {
    const step1 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/index.tsx"
    );
    const vluchtnummer = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/Vluchtnummer.tsx"
    );

    expect(step1).toContain("stacked");
    expect(vluchtnummer).toContain("stacked");
    expect(flightPlanCreateBodyClass).toContain("overflow-y-auto");
    expect(flightPlanCreateShellClass).toContain("flex-col");
  });

  it("raises validation, choice descriptions, and import status to 16 px", () => {
    expect(flightPlanCreateErrorClass).toContain("text-sm");
    expect(flightPlanCreateErrorClass).toContain("text-shell-danger");
    expect(flightPlanCreateErrorClass).not.toContain("text-xs");
    expect(flightPlanCreateErrorClass).not.toContain("text-red-500");
    expect(flightPlanCreateChoiceDescriptionClass).toContain("text-sm");
    expect(flightPlanCreateChoiceDescriptionClass).not.toContain("text-xs");
    expect(flightPlanCreateImportStatusClass).toContain("text-sm");
    expect(flightPlanCreateImportStatusClass).not.toContain("text-xs");

    const vluchtnummer = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/Vluchtnummer.tsx"
    );
    const choice = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/FlightPlanChoice.tsx"
    );
    const importPlan = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/ImportVluchtPlan.tsx"
    );

    expect(vluchtnummer).toContain("flightPlanCreateErrorClass");
    expect(vluchtnummer).not.toContain("text-red-500");
    expect(choice).toContain("flightPlanCreateChoiceDescriptionClass");
    expect(choice).not.toContain("text-xs");
    expect(importPlan).toContain("flightPlanCreateImportStatusClass");
    expect(importPlan).not.toContain("text-xs");
  });

  it("uses rounded-card on the three related entry choices", () => {
    expect(flightPlanCreateChoiceClass).toContain("rounded-card");
    expect(flightPlanCreateChoiceClass).not.toContain("rounded-lg");

    const fase1 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/TemplateFlights/Fase1.tsx"
    );
    expect(fase1).toContain("FlightPlanChoice");
    expect(fase1).toContain("ImportVluchtPlan");
    expect(fase1).toContain("vluchtenTemplate");
    expect(fase1).toContain("aandachtspunten");
  });

  it("puts step 1 actions in the shared footer with 8 px gap and 12 px padding", () => {
    expect(flightPlanCreateFooterClass).toContain("border-t");
    expect(flightPlanCreateFooterClass).toContain("gap-2");
    expect(flightPlanCreateFooterClass).toContain("p-3");
    expect(flightPlanCreateFooterClass).toContain("bg-white");

    const step1 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/index.tsx"
    );
    const buttons = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/Buttons.tsx"
    );

    expect(step1).toContain("flightPlanCreateFooterClass");
    expect(step1.indexOf("<Buttons")).toBeGreaterThan(
      step1.indexOf("flightPlanCreateBodyClass")
    );
    expect(buttons).not.toContain("text-[12px]");
    expect(buttons).not.toContain("mt-6");
  });

  it("restyles template search to 8 px radius and token borders", () => {
    expect(flightPlanCreateSearchClass).toContain("rounded-control");
    expect(flightPlanCreateSearchClass).toContain("border-shell-border");
    expect(flightPlanCreateSearchClass).not.toContain("rounded-md");
    expect(flightPlanCreateSearchClass).not.toContain("border-slate-300");

    const fase2 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step1/TemplateFlights/Fase2.tsx"
    );
    expect(fase2).toContain("flightPlanCreateSearchClass");
    expect(fase2).toContain("content.common.vorige");
  });

  it("keeps filtering and bulk selection above the list with navigation in the footer", () => {
    const selection = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureSelection.tsx"
    );
    const step2 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step2/Buttons.tsx"
    );
    const step3 = readSrc(
      "Components/Voorbereiding/FlightPlan/Steps/Step3/Buttons.tsx"
    );

    expect(selection.indexOf("<SelectButtons")).toBeGreaterThan(
      selection.indexOf("<Header")
    );
    expect(selection.indexOf("flight-plan-list")).toBeGreaterThan(
      selection.indexOf("<SelectButtons")
    );
    expect(selection.indexOf("{props.footer}")).toBeGreaterThan(
      selection.indexOf("flight-plan-list")
    );
    expect(step2.indexOf("labels.vorige")).toBeLessThan(
      step2.indexOf("labels.annuleren")
    );
    expect(step3.indexOf("labels.vorige")).toBeLessThan(
      step3.indexOf("labels.annuleren")
    );

    const featureCard = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx"
    );
    expect(featureCard).toContain("text-sm");
    expect(featureCard).not.toContain("text-xs");
  });
});
