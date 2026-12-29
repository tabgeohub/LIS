import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  flightPlanSummaryBodyClass,
  flightPlanSummaryDateClass,
} from "Components/Common/flightPlanSummaryChrome";
import {
  reuseFlightPlanErrorClass,
  reuseFlightPlanSearchClass,
  reuseFlightPlanShellClass,
} from "./reuseFlightPlanChrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Vluchtplan hergebruiken chrome", () => {
  it("uses shell surfaces and an 8 px search field", () => {
    expect(reuseFlightPlanShellClass).toContain("bg-shell-ribbon");
    expect(reuseFlightPlanShellClass).not.toContain("bg-slate-50");
    expect(reuseFlightPlanSearchClass).toContain("rounded-control");
    expect(reuseFlightPlanSearchClass).toContain("border-shell-border");
    expect(reuseFlightPlanSearchClass).not.toContain("rounded-md");
    expect(reuseFlightPlanSearchClass).not.toContain("border-slate-300");

    const step1 = readSrc(
      "Components/Voorbereiding/ReuseFlightPlan/Steps/Step1/index.tsx"
    );
    expect(step1).toContain("reuseFlightPlanShellClass");
    expect(step1).toContain("reuseFlightPlanSearchClass");
    expect(step1).not.toContain("bg-slate-50");
    expect(step1).not.toContain("border-slate-300");
  });

  it("keeps date and optional description readable on summary cards", () => {
    expect(flightPlanSummaryDateClass).toContain("text-sm");
    expect(flightPlanSummaryDateClass).toContain("tabular-nums");
    expect(flightPlanSummaryBodyClass).toContain("text-sm");
    expect(flightPlanSummaryDateClass).not.toContain("text-xs");
    expect(flightPlanSummaryBodyClass).not.toContain("text-xs");
  });

  it("stacks 16 px labels on step 2 fields and raises validation", () => {
    expect(reuseFlightPlanErrorClass).toContain("text-sm");
    expect(reuseFlightPlanErrorClass).toContain("text-shell-danger");
    expect(reuseFlightPlanErrorClass).not.toContain("text-xs");
    expect(reuseFlightPlanErrorClass).not.toContain("text-red-500");

    const form = readSrc(
      "Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/FormInputs.tsx"
    );
    const vluchtnummer = readSrc(
      "Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/Vluchtnummer.tsx"
    );

    expect(form).toContain("stacked");
    expect(vluchtnummer).toContain("stacked");
    expect(vluchtnummer).toContain("reuseFlightPlanErrorClass");
    expect(vluchtnummer).not.toContain("text-red-500");
    expect(vluchtnummer).not.toContain("text-xs");
  });

  it("keeps point and geometry selection on 16 px metadata", () => {
    const featureCard = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx"
    );
    expect(featureCard).toContain("text-sm");
    expect(featureCard).not.toContain("text-xs");
  });

  it("keeps Kopieer vluchtplan primary and Vorige left on step 2", () => {
    const step1Buttons = readSrc(
      "Components/Voorbereiding/ReuseFlightPlan/Steps/Step1/Buttons.tsx"
    );
    const step2Buttons = readSrc(
      "Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/Buttons.tsx"
    );

    expect(step1Buttons).toContain("kopieerVluchtplan");
    expect(step1Buttons).toContain("primary-button");
    expect(step2Buttons.indexOf("labels.vorige")).toBeLessThan(
      step2Buttons.indexOf("labels.opslaan")
    );
  });
});
