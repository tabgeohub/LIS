import { describe, expect, it } from "vitest";
import {
  addToPlanBodyClass,
  addToPlanChoiceRowClass,
  addToPlanCountClass,
  addToPlanCountEmptyClass,
  addToPlanFooterClass,
  addToPlanInstructionCardClass,
  addToPlanInstructionIconClass,
  addToPlanInstructionTextClass,
  addToPlanLegendClass,
  addToPlanListShellClass,
  addToPlanQuestionCardClass,
  addToPlanShellClass,
  addToPlanStatusCardClass,
  addToPlanSuccessCardClass,
  addToPlanSuccessIconClass,
} from "./addToPlanChrome";
import {
  filterPlansWithoutPoint,
  formatAddToPlanDestination,
  formatAddToPlanPointCount,
  formatAddToPlanSuccessMessage,
} from "./addToPlanDisplay";

describe("map add-to-plan panel chrome", () => {
  it("fills the side panel with one scrolling body and a wrapping action footer", () => {
    expect(addToPlanShellClass).toContain("flex");
    expect(addToPlanShellClass).toContain("h-full");
    expect(addToPlanShellClass).toContain("min-h-0");
    expect(addToPlanShellClass).toContain("flex-col");
    expect(addToPlanBodyClass).toContain("min-h-0");
    expect(addToPlanBodyClass).toContain("flex-1");
    expect(addToPlanBodyClass).toContain("overflow-y-auto");
    expect(addToPlanBodyClass).toContain("bg-shell-ribbon");
    expect(addToPlanBodyClass).toContain("p-3");
    expect(addToPlanFooterClass).toContain("border-t");
    expect(addToPlanFooterClass).toContain("border-shell-border");
    expect(addToPlanFooterClass).toContain("bg-white");
    expect(addToPlanFooterClass).toContain("p-3");
    expect(addToPlanFooterClass).toContain("flex-wrap");
    expect(addToPlanFooterClass).toContain("gap-2");
    expect(addToPlanListShellClass).toContain("min-h-0");
    expect(addToPlanListShellClass).toContain("flex-1");
    expect(addToPlanListShellClass).not.toContain("55vh");
  });

  it("shows the existing question as a visible 16 px legend", () => {
    expect(addToPlanLegendClass).toContain("text-sm");
    expect(addToPlanLegendClass).toContain("font-semibold");
    expect(addToPlanLegendClass).toContain("text-shell-text");
    expect(addToPlanLegendClass).not.toContain("sr-only");
    expect(addToPlanQuestionCardClass).toContain("rounded-card");
    expect(addToPlanQuestionCardClass).toContain("border-shell-border");
    expect(addToPlanQuestionCardClass).toContain("bg-white");
    expect(addToPlanQuestionCardClass).toContain("p-3");
  });

  it("gives each Ja or Nee choice a full-width 40 px row with selected blue treatment", () => {
    const idle = addToPlanChoiceRowClass(false);
    const selected = addToPlanChoiceRowClass(true);

    expect(idle).toContain("min-h-10");
    expect(idle).toContain("w-full");
    expect(idle).toContain("rounded-control");
    expect(idle).toContain("gap-2");
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("text-shell-selected-text");
    expect(selected).toContain("border-primary");
  });

  it("replaces the icon-only polygon control with a 40 px instruction tile", () => {
    expect(addToPlanInstructionIconClass).toContain("size-10");
    expect(addToPlanInstructionIconClass).toContain("bg-blue-50");
    expect(addToPlanInstructionIconClass).toContain("text-primary");
    expect(addToPlanInstructionCardClass).toContain("rounded-card");
    expect(addToPlanInstructionCardClass).toContain("border-shell-border");
    expect(addToPlanInstructionCardClass).toContain("bg-white");
    expect(addToPlanInstructionTextClass).toContain("text-sm");
    expect(addToPlanInstructionTextClass).not.toContain("text-[12px]");
  });

  it("shows a readable empty count and a selected count beneath the instruction", () => {
    expect(addToPlanCountEmptyClass).toContain("text-sm");
    expect(addToPlanCountClass).toContain("text-sm");
    expect(addToPlanCountClass).toContain("bg-shell-selected");
    expect(formatAddToPlanPointCount(0)).toBe(
      "Er zijn nog geen aandachtspunten geselecteerd."
    );
    expect(formatAddToPlanPointCount(1)).toBe(
      "Er is 1 aandachtspunt geselecteerd."
    );
    expect(formatAddToPlanPointCount(3)).toBe(
      "Er zijn 3 aandachtspunten geselecteerd."
    );
  });

  it("shows loading and error states in a readable status card", () => {
    expect(addToPlanStatusCardClass).toContain("text-sm");
    expect(addToPlanStatusCardClass).toContain("rounded-card");
    expect(addToPlanStatusCardClass).toContain("bg-white");
    expect(addToPlanStatusCardClass).not.toContain("text-[12px]");
  });

  it("shows success with a 20 px check and the destination plan number or name", () => {
    expect(addToPlanSuccessIconClass).toContain("size-5");
    expect(addToPlanSuccessCardClass).toContain("text-sm");
    expect(addToPlanSuccessCardClass).toContain("rounded-card");
    expect(
      formatAddToPlanDestination({
        vluchtnummer: "VP-204",
        omschrijving: "Kustlijn inspectie",
      })
    ).toBe("VP-204");
    expect(
      formatAddToPlanDestination({
        vluchtnummer: "  ",
        omschrijving: "Kustlijn inspectie",
      })
    ).toBe("Kustlijn inspectie");
    expect(
      formatAddToPlanSuccessMessage({
        vluchtnummer: "VP-204",
        omschrijving: "Kustlijn inspectie",
      })
    ).toBe(
      "Aandachtspunt(en) is/zijn toegevoegd aan vluchtplan 'VP-204'."
    );
  });
});

describe("Nee branch plan filter", () => {
  it("keeps only preprepared plans that do not already contain the clicked point", () => {
    const plans = [
      { id: 1, points: [{ id: 9 }, { id: 4 }] },
      { id: 2, points: [{ id: 7 }] },
      { id: 3, points: [] },
    ];

    expect(filterPlansWithoutPoint(plans, 9).map((plan) => plan.id)).toEqual([
      2, 3,
    ]);
  });
});
