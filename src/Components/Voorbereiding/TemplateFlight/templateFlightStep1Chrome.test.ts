import { describe, expect, it } from "vitest";
import {
  applyTemplateNameCreateOutcome,
  canPlaceTemplateNameIconBesideField,
  isTemplateNameNextDisabled,
} from "./templateFlightStep1Actions";
import {
  templateFlightStep1BodyClass,
  templateFlightStep1CardClass,
  templateFlightStep1ErrorClass,
  templateFlightStep1FieldBlockClass,
  templateFlightStep1FieldClass,
  templateFlightStep1FooterClass,
  templateFlightStep1IconTileClass,
  templateFlightStep1LabelClass,
  templateFlightStep1RowClass,
  templateFlightStep1ShellClass,
} from "./templateFlightStep1Chrome";

describe("template name panel chrome", () => {
  it("fills the side panel with one scrolling body and a wrapping action footer", () => {
    expect(templateFlightStep1ShellClass).toContain("flex");
    expect(templateFlightStep1ShellClass).toContain("h-full");
    expect(templateFlightStep1ShellClass).toContain("min-h-0");
    expect(templateFlightStep1ShellClass).toContain("flex-col");
    expect(templateFlightStep1ShellClass).toContain("bg-shell-ribbon");
    expect(templateFlightStep1BodyClass).toContain("min-h-0");
    expect(templateFlightStep1BodyClass).toContain("flex-1");
    expect(templateFlightStep1BodyClass).toContain("overflow-y-auto");
    expect(templateFlightStep1BodyClass).toContain("bg-shell-ribbon");
    expect(templateFlightStep1BodyClass).toContain("p-3");
    expect(templateFlightStep1FooterClass).toContain("flex");
    expect(templateFlightStep1FooterClass).toContain("shrink-0");
    expect(templateFlightStep1FooterClass).toContain("flex-wrap");
    expect(templateFlightStep1FooterClass).toContain("justify-end");
    expect(templateFlightStep1FooterClass).toContain("gap-2");
    expect(templateFlightStep1FooterClass).toContain("border-t");
    expect(templateFlightStep1FooterClass).toContain("border-shell-border");
    expect(templateFlightStep1FooterClass).toContain("bg-white");
    expect(templateFlightStep1FooterClass).toContain("p-3");
  });

  it("places the required name field in a white card with a 40 px template tile", () => {
    expect(templateFlightStep1CardClass).toContain("rounded-card");
    expect(templateFlightStep1CardClass).toContain("border-shell-border");
    expect(templateFlightStep1CardClass).toContain("bg-white");
    expect(templateFlightStep1CardClass).toContain("p-3");
    expect(templateFlightStep1IconTileClass).toContain("size-10");
    expect(templateFlightStep1IconTileClass).toContain("bg-primary-muted");
    expect(templateFlightStep1IconTileClass).toContain("text-primary");
    expect(templateFlightStep1LabelClass).toContain("text-sm");
    expect(templateFlightStep1LabelClass).toContain("font-medium");
    expect(templateFlightStep1LabelClass).toContain("text-shell-label");
    expect(templateFlightStep1FieldClass).toContain("inputClass");
    expect(templateFlightStep1FieldClass).toContain("!min-h-10");
    expect(templateFlightStep1FieldClass).toContain("w-full");
    expect(templateFlightStep1FieldClass).not.toContain("75%");
  });

  it("keeps the icon beside the field only when the card can hold the full label", () => {
    expect(templateFlightStep1RowClass).toContain("flex");
    expect(templateFlightStep1RowClass).toContain("gap-3");
    expect(templateFlightStep1FieldBlockClass).toContain("min-w-0");
    expect(templateFlightStep1FieldBlockClass).toContain("flex-1");
    expect(canPlaceTemplateNameIconBesideField(231)).toBe(false);
    expect(canPlaceTemplateNameIconBesideField(232)).toBe(true);
    expect(canPlaceTemplateNameIconBesideField(184)).toBe(false);
  });

  it("shows a create failure as 16 px inline error text", () => {
    expect(templateFlightStep1ErrorClass).toContain("text-sm");
    expect(templateFlightStep1ErrorClass).toContain("leading-[22px]");
    expect(templateFlightStep1ErrorClass).toContain("text-shell-danger");
    expect(templateFlightStep1ErrorClass).not.toContain("text-xs");
  });
});

describe("template name progression", () => {
  it("blocks Volgende when the name is blank", () => {
    expect(isTemplateNameNextDisabled("", false)).toBe(true);
    expect(isTemplateNameNextDisabled("   ", false)).toBe(true);
    expect(isTemplateNameNextDisabled("Template A", false)).toBe(false);
  });

  it("blocks Volgende while the create request is pending", () => {
    expect(isTemplateNameNextDisabled("Template A", true)).toBe(true);
  });

  it("keeps the typed name and surfaces the error when create fails", () => {
    expect(
      applyTemplateNameCreateOutcome({
        name: "Template A",
        ok: false,
        error: "Er bestaat al een sjabloon met deze naam.",
      })
    ).toEqual({
      name: "Template A",
      error: "Er bestaat al een sjabloon met deze naam.",
      advanced: false,
    });
  });

  it("advances only after a successful create", () => {
    expect(
      applyTemplateNameCreateOutcome({
        name: "Template A",
        ok: true,
        error: null,
      })
    ).toEqual({
      name: "Template A",
      error: null,
      advanced: true,
    });
  });
});
