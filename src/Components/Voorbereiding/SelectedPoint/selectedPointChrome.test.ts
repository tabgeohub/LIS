import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import content from "../../../constants/content.json";
import { planAttachmentAlt } from "./ViewPlans/planAttachmentAlt";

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

describe("map point selection chrome", () => {
  it("leaves add-to-plan structure in place", () => {
    const step1 = readSrc(
      "Components/Voorbereiding/SelectedPoint/AddToPlan/Step1.tsx"
    );
    const chrome = readSrc(
      "Components/Voorbereiding/SelectedPoint/AddToPlan/addToPlanChrome.ts"
    );

    expect(step1).toContain("AddToPlanQuestionStep");
    expect(chrome).toContain("rounded-card");
  });

  it("uses 10 px cards and token tiles on detail, edit, and delete", () => {
    const details = readSrc(
      "Components/Voorbereiding/SelectedPoint/SelectedPointDetails/index.tsx"
    );
    const edit = readSrc(
      "Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1.tsx"
    );
    const coords = readSrc(
      "Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step2/Step2Sub2.tsx"
    );
    const remove = readSrc(
      "Components/Voorbereiding/SelectedPoint/DeletePoint/index.tsx"
    );

    for (const source of [details, edit, coords, remove]) {
      expect(source).toContain("rounded-card");
      expect(source).not.toContain("rounded-lg");
    }

    expect(details).toContain("bg-primary-muted");
    expect(details).not.toContain("bg-blue-50");
    expect(remove).toContain("border-shell-danger-border");
    expect(remove).toContain("text-shell-danger");
    expect(remove).toContain("clickedPoint.omschrijving");
    expect(remove).not.toContain("border-red-200");
    expect(remove).not.toContain("bg-red-50");
    expect(remove).not.toContain("text-red-700");
  });

  it("raises compact panel actions to 36 px", () => {
    const css = readSrc("index.css");
    const action = cssBlock(css, ".panel-action");

    expect(action).toContain("min-h-[36px]");
    expect(action).not.toContain("min-h-[34px]");
  });

  it("uses the shared checkbox and token loading colors on edit", () => {
    const step1 = readSrc(
      "Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1.tsx"
    );
    const buttons = readSrc(
      "Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1Buttons.tsx"
    );

    expect(step1).toContain("checkboxClass");
    expect(step1).not.toContain("accent-primary");
    expect(buttons).toContain("WizardLoadingOverlay");
    expect(buttons).not.toContain("bg-gray-100");
    expect(buttons).not.toContain("text-blue-500");
    expect(buttons).not.toContain("text-gray-500");
  });

  it("uses Dutch labels for update and WGS84 coordinates", () => {
    const coords = readSrc(
      "Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step2/Step2Sub2.tsx"
    );

    expect(content.common.update).toBe("Bijwerken");
    expect(content.voorbereiding.aandachtspuntAanmaken.step3.long).toBe(
      "Lengtegraad"
    );
    expect(content.voorbereiding.aandachtspuntAanmaken.step3.lat).toBe(
      "Breedtegraad"
    );
    expect(coords).toContain("content.common.update");
    expect(coords).toContain("coordinateLabels.long");
    expect(coords).toContain("coordinateLabels.lat");
    expect(coords).toContain("aandachtspuntAanmaken.step3");
    expect(coords).not.toContain('label="Longitude"');
    expect(coords).not.toContain('label="Latitude"');
    expect(coords).not.toContain("'update'");
  });

  it("gives attachment thumbnails a light border and Dutch alt text", () => {
    const grid = readSrc(
      "Components/Voorbereiding/SelectedPoint/ViewPlans/PlanAttachmentGrid.tsx"
    );

    expect(grid).toContain("border-shell-border");
    expect(grid).toContain("planAttachmentAlt");
    expect(grid).not.toContain("shadow-md");
    expect(grid).not.toContain("Attachment ${attachment.id}");
    expect(planAttachmentAlt({ pointName: "Brug", index: 0 })).toBe(
      "Foto 1 van Brug"
    );
    expect(planAttachmentAlt({ index: 1 })).toBe("Foto 2");
  });

  it("puts Vorige left and stacks plan field labels", () => {
    const panel = readSrc("Components/Common/PlanInformationPanel.tsx");
    const fields = readSrc("Components/Common/PlanInformationFields.tsx");

    expect(panel).toContain("mr-auto");
    expect(panel).not.toContain("justify-end");
    expect(panel).not.toContain("text-[12px]");
    expect(fields).toContain("stacked");
    expect(fields).toContain('label="Datum"');
    expect(fields).toContain('label="Aanvullende info"');
    expect(fields).not.toContain('label="Datum: "');
    expect(fields).not.toContain('label="Aanvullende info:"');
  });
});
