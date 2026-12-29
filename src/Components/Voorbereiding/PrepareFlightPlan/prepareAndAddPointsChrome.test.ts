import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import content from "../../../constants/content.json";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Voorbereiding afronden and Aandachtspunt toevoegen chrome", () => {
  it("keeps the finalize warning on 16 px warning-card tokens inside the finalize flow", () => {
    const picker = readSrc("Components/Common/FlightPlanPicker.tsx");
    const prepare = readSrc(
      "Components/Voorbereiding/PrepareFlightPlan/Steps/Step1.tsx"
    );
    const addPoints = readSrc(
      "Components/Voorbereiding/AddPointsVluchtPlan/Step1/index.tsx"
    );

    expect(picker).toContain("text-sm");
    expect(picker).toContain("bg-[#FFFBEB]");
    expect(picker).toContain("border-[#FDE68A]");
    expect(picker).toContain("text-[#78350F]");
    expect(picker).not.toContain("text-xs");
    expect(picker).not.toContain("bg-amber-50");
    expect(prepare).toContain("warning=");
    expect(prepare).toContain(
      "Na afronding kan dit vluchtplan niet meer worden aangepast."
    );
    expect(addPoints).not.toContain("warning=");
  });

  it("places the simple name-and-date picker on the workspace surface", () => {
    const picker = readSrc("Components/Common/FlightPlanPicker.tsx");

    expect(picker).toContain("bg-shell-ribbon");
    expect(picker).not.toContain("bg-surface");
    expect(picker).toContain("vluchtnummer: plan.vluchtnummer, datum: plan.datum");
    expect(picker).not.toContain("omschrijving");
  });

  it("shows Periode van-tot from content.json on the add-to-plan filter", () => {
    expect(content.common.filterSection.PeriodeVanTot).toBe("Periode van-tot");

    const filter = readSrc(
      "Components/Voorbereiding/AddPointsVluchtPlan/Common/Filter.tsx"
    );
    expect(filter).toContain("PeriodeVanTot");
    expect(filter).not.toContain("Periodoe van-tot");
  });

  it("removes leftover 12 px footer wrappers from later add-to-plan steps", () => {
    const step2 = readSrc(
      "Components/Voorbereiding/AddPointsVluchtPlan/Step2/Buttons.tsx"
    );
    const step3 = readSrc(
      "Components/Voorbereiding/AddPointsVluchtPlan/Step3/Buttons.tsx"
    );

    expect(step2).not.toContain("text-[12px]");
    expect(step3).not.toContain("text-[12px]");
    expect(step2.indexOf("labels.vorige")).toBeLessThan(
      step2.indexOf("labels.volgende")
    );
    expect(step3.indexOf("labels.vorige")).toBeLessThan(
      step3.indexOf("labels.toevoegen")
    );
  });

  it("keeps point selection visible on 16 px rows before Volgende", () => {
    const featureCard = readSrc(
      "Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx"
    );
    const lists = readSrc(
      "Components/Voorbereiding/AddPointsVluchtPlan/Common/StepContentLists.tsx"
    );
    const picker = readSrc("Components/Common/FlightPlanPicker.tsx");

    expect(featureCard).toContain("text-sm");
    expect(featureCard).not.toContain("text-xs");
    expect(lists).toContain("FeatureSelection");
    expect(picker).toContain("disabled={!selected || isError}");
    expect(picker).toContain("common.volgende");
  });

  it("keeps finalize confirmation on ConfirmModalChrome with primary and secondary actions", () => {
    const modal = readSrc(
      "Components/Voorbereiding/PrepareFlightPlan/Steps/CongfirmationModal.tsx"
    );

    expect(modal).toContain("ConfirmModalChrome");
    expect(modal).toContain("primary-button");
    expect(modal).toContain("secondary-button");
  });
});
