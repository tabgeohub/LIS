import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import content from "../../../constants/content.json";
import { duplicateFlightPlanShellClass } from "./Steps/DuplicateFlightPlan/duplicateFlightPlanChrome";
import { addPointShellClass } from "./Steps/AddPointStep/addPointStepChrome";
import {
  viewPlanCaptionClass,
  viewPlanEditFooterClass,
  viewPlanEditHelperClass,
  viewPlanExportButtonClass,
  viewPlanHintClass,
  viewPlanSearchClass,
  viewPlanStatusClass,
} from "./viewPlanChrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Vluchtplaninformatie chrome", () => {
  it("restyles list search fields to 8 px radius and token borders", () => {
    const step1 = readSrc("Components/Voorbereiding/ViewPlan/Steps/Step1/index.tsx");
    const points = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/Step2/PointsList.tsx"
    );
    const plans = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/AddPointsFromPlan/SelectFromSource/PlansList.tsx"
    );

    expect(viewPlanSearchClass).toContain("rounded-control");
    expect(viewPlanSearchClass).toContain("border-shell-border");
    expect(viewPlanSearchClass).not.toContain("rounded-md");
    expect(viewPlanSearchClass).not.toContain("border-slate-300");

    for (const source of [step1, points, plans]) {
      expect(source).toContain("viewPlanSearchClass");
      expect(source).not.toContain("rounded-md");
      expect(source).not.toContain("border-slate-300");
    }
  });

  it("raises status, duplicate hint, plan caption, and edit helper to 16 px", () => {
    const buttons = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/Step1/Buttons.tsx"
    );
    const step2 = readSrc("Components/Voorbereiding/ViewPlan/Steps/Step2/index.tsx");
    const edit = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/EditPoint/index.tsx"
    );

    expect(viewPlanStatusClass).toContain("text-sm");
    expect(viewPlanHintClass).toContain("text-sm");
    expect(viewPlanCaptionClass).toContain("text-sm");
    expect(viewPlanEditHelperClass).toContain("text-sm");
    expect(buttons).toContain("viewPlanStatusClass");
    expect(buttons).toContain("viewPlanHintClass");
    expect(buttons).not.toContain("text-xs");
    expect(step2).toContain("Vluchtplan informatie");
    expect(step2).toContain("viewPlanCaptionClass");
    expect(step2).not.toContain("text-xs");
    expect(edit).toContain("viewPlanEditHelperClass");
    expect(edit).not.toContain("text-xs");
  });

  it("uses the Dutch duplicate title from content and keeps action order", () => {
    expect(content.common.dupliceren).toBe("Dupliceren");

    const buttons = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/Step1/Buttons.tsx"
    );
    expect(buttons).toContain("dupliceren");
    expect(buttons).not.toContain('label: "Duplicate"');
    expect(buttons.indexOf("dupliceren")).toBeLessThan(
      buttons.indexOf("labels.volgende")
    );
    expect(buttons.indexOf("labels.volgende")).toBeLessThan(
      buttons.indexOf("labels.annuleren")
    );
  });

  it("makes the export icon control 36 px with a Dutch name and focus ring", () => {
    const plan = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/Step1/SinglePlan.tsx"
    );

    expect(viewPlanExportButtonClass).toContain("size-9");
    expect(viewPlanExportButtonClass).toContain("focus-visible");
    expect(plan).toContain("viewPlanExportButtonClass");
    expect(plan).not.toContain("size-8");
    expect(plan).toContain("aria-label={`Exporteer ${plan.vluchtnummer} naar Excel`}");
  });

  it("stacks 16 px step 2 labels in grouped cards and corrects Aanmaakdatum", () => {
    const form = readSrc("Components/Voorbereiding/ViewPlan/Steps/Step2/Form.tsx");

    expect(form).toContain("stacked");
    expect(form).toContain("grouped");
    expect(form).toContain("Aanmaakdatum");
    expect(form).not.toContain("Aanmaaldatum");
    expect(form).not.toContain("text-xs");
    expect(form).toContain("disabled");
  });

  it("uses consistent geometry icons and colors for point, line, and polygon", () => {
    const points = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/Step2/PointsList.tsx"
    );

    expect(points).toContain("TbMapPin");
    expect(points).toContain("TbLine");
    expect(points).toContain("TbPolygon");
    expect(points).toContain("bg-blue-50");
    expect(points).toContain("text-blue-700");
    expect(points).toContain("bg-green-50");
    expect(points).toContain("text-green-700");
    expect(points).toContain("bg-amber-50");
    expect(points).toContain("text-amber-800");
    expect(points).not.toContain("text-amber-600");
    expect(points).not.toContain("text-green-600");
    expect(points).not.toContain("FiMapPin");
  });

  it("stacks edit-point fields at 40 px and puts Vorige left in the shared footer", () => {
    const form = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/EditPoint/Form.tsx"
    );
    const buttons = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/EditPoint/Buttons/index.tsx"
    );

    expect(form).toContain("stacked");
    expect(viewPlanEditFooterClass).toContain("border-t");
    expect(viewPlanEditFooterClass).toContain("bg-white");
    expect(buttons).toContain("viewPlanEditFooterClass");
    expect(buttons).not.toContain("text-[12px]");
    expect(buttons).not.toContain("mt-6");
    expect(buttons).toContain("vorige");
    expect(buttons.indexOf("content.common.vorige")).toBeLessThan(
      buttons.indexOf("<Submit")
    );
  });

  it("restyles add-points tabs with token surfaces and 8 px radius", () => {
    const tabs = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/AddPointsFromPlan/Tabs.tsx"
    );

    expect(tabs).toContain("rounded-control");
    expect(tabs).toContain("z-10");
    expect(tabs).not.toContain("rounded-md");
    expect(tabs).not.toContain("bg-gray-100");
    expect(tabs).not.toContain("text-gray-600");
  });

  it("uses Bijwerken for the shared update label", () => {
    expect(content.common.update).toBe("Bijwerken");
  });

  it("leaves duplicate and AddPointStep structure in place", () => {
    expect(duplicateFlightPlanShellClass).toContain("bg-shell-ribbon");
    expect(addPointShellClass).toContain("bg-shell-ribbon");

    const duplicate = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/DuplicateFlightPlan/Step2/index.tsx"
    );
    const addPoint = readSrc(
      "Components/Voorbereiding/ViewPlan/Steps/AddPointStep/index.tsx"
    );
    expect(duplicate).toContain("duplicateFlightPlanShellClass");
    expect(addPoint).toContain("addPointShellClass");
  });
});
