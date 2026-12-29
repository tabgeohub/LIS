import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  drawingToolClearButtonClass,
  drawingToolErrorClass,
  drawingToolInstructionClass,
  drawingToolStep1FooterClass,
  drawingToolStep2BodyClass,
  drawingToolStep2ShellClass,
  drawingToolTileClass,
  drawingToolTileIdleClass,
  drawingToolTileSelectedClass,
} from "./drawingToolChrome";

const srcRoot = path.resolve(__dirname, "../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("Tekengereedschap chrome", () => {
  it("raises Lijn and Veelhoek tiles to 16 px with token selected fills", () => {
    expect(drawingToolTileClass).toContain("text-sm");
    expect(drawingToolTileClass).toContain("rounded-control");
    expect(drawingToolTileClass).toContain("focus-visible:outline");
    expect(drawingToolTileIdleClass).toContain("border-shell-border");
    expect(drawingToolTileSelectedClass).toMatch(/shell-selected|primary-muted/);
    expect(drawingToolTileClass).not.toContain("text-[13px]");
    expect(drawingToolTileClass).not.toContain("rounded-lg");

    const options = readSrc(
      "Components/Voorbereiding/DrawingTool/Step1/Options.tsx"
    );

    expect(options).toContain("Lijn");
    expect(options).toContain("Veelhoek");
    expect(options).toContain("TbLine");
    expect(options).toContain("TbPolygon");
    expect(options).toContain("drawingToolTileClass");
    expect(options).toContain("drawingToolTileSelectedClass");
    expect(options).not.toContain("text-[13px]");
    expect(options).not.toContain("rounded-lg");
    expect(options).not.toContain("border-slate-200");
    expect(options).not.toContain("bg-blue-50");
  });

  it("raises draw instructions to 16 px token type", () => {
    expect(drawingToolInstructionClass).toContain("text-sm");
    expect(drawingToolInstructionClass).toContain("text-shell-label");
    expect(drawingToolErrorClass).toContain("text-shell-danger");

    const text = readSrc("Components/Voorbereiding/DrawingTool/Step1/Text.tsx");

    expect(text).toContain("drawingToolInstructionClass");
    expect(text).toContain("drawingToolErrorClass");
    expect(text).not.toContain("text-[13px]");
    expect(text).not.toContain("text-slate-600");
    expect(text).not.toContain("text-red-700");
  });

  it("uses shared 36 px primitives for Alles wissen, Opslaan, and Annuleren", () => {
    expect(drawingToolClearButtonClass).toContain("panel-action--danger");
    expect(drawingToolClearButtonClass).toContain("min-h-9");
    expect(drawingToolClearButtonClass).toContain("!min-h-9");
    expect(drawingToolClearButtonClass).toContain("mr-auto");
    expect(drawingToolStep1FooterClass).toMatch(/p-3|p-lis-section/);

    const clear = readSrc(
      "Components/Voorbereiding/DrawingTool/Step1/ClearButton.tsx"
    );
    const save = readSrc(
      "Components/Voorbereiding/DrawingTool/Step1/ConfirmButton.tsx"
    );
    const actions = readSrc(
      "Components/Voorbereiding/DrawingTool/Step1/DrawingToolStep1Actions.tsx"
    );

    expect(clear).toContain("Alles wissen");
    expect(clear).toContain("drawingToolClearButtonClass");
    expect(clear).not.toContain("h-[35px]");
    expect(clear).not.toContain("text-xs");
    expect(clear).not.toContain("rounded-md");

    expect(save).toContain("Opslaan");
    expect(save).toContain("primary-button");
    expect(save).not.toContain("h-[35px]");
    expect(save).not.toContain("text-xs");

    expect(actions).toContain("quiet-button");
    expect(actions).toContain("drawingToolStep1FooterClass");
    expect(actions).not.toContain("p-2");
    expect(actions).not.toContain("!px-2");
  });

  it("raises step 2 validation to 16 px danger and uses LoadingBars for pending save", () => {
    const field = readSrc(
      "Components/Voorbereiding/DrawingTool/Step2/GeometryOmschrijvingField.tsx"
    );
    const buttons = readSrc(
      "Components/Voorbereiding/DrawingTool/Step2/Buttons.tsx"
    );

    expect(field).toContain("Deze omschrijving bestaat al");
    expect(field).toContain("text-sm");
    expect(field).toMatch(/text-shell-danger|text-danger/);
    expect(field).not.toContain("text-xs");
    expect(field).not.toContain("text-red-500");

    expect(buttons).toContain("LoadingBars");
    expect(buttons).toContain("Bezig met opslaan");
    expect(buttons).not.toContain("animate-spin");
    expect(buttons).not.toContain("bg-gray-100/50");
    expect(buttons).not.toContain("text-gray-600");
  });

  it("keeps the step 2 footer outside the scrolling form body", () => {
    expect(drawingToolStep2ShellClass).toContain("h-full");
    expect(drawingToolStep2ShellClass).toContain("min-h-0");
    expect(drawingToolStep2ShellClass).toContain("flex-col");
    expect(drawingToolStep2BodyClass).toContain("overflow-y-auto");

    const step2 = readSrc(
      "Components/Voorbereiding/DrawingTool/Step2/index.tsx"
    );

    expect(step2).toContain("drawingToolStep2ShellClass");
    expect(step2).toContain("drawingToolStep2BodyClass");
    expect(step2).toContain("<Form");
    expect(step2).toContain("<Buttons");
    expect(step2).not.toContain("max-h-[97%]");
    expect(step2).toMatch(
      /drawingToolStep2BodyClass[\s\S]*<Form[\s\S]*<\/div>[\s\S]*<Buttons/
    );
  });
});
