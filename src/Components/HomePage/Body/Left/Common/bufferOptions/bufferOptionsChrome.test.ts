import { describe, expect, it } from "vitest";
import {
  bufferGroupMenuClass,
  bufferOptionsBodyClass,
  bufferOptionsCardClass,
  bufferOptionsDangerActionClass,
  bufferOptionsErrorClass,
  bufferOptionsFieldClass,
  bufferOptionsFooterClass,
  bufferOptionsHeadingClass,
  bufferOptionsIconTileClass,
  bufferOptionsLabelClass,
  bufferOptionsPrimaryActionClass,
  bufferOptionsSecondaryActionClass,
  bufferOptionsShellClass,
  bufferOptionsSketchNoteClass,
  bufferOptionsSketchRowClass,
} from "./bufferOptionsChrome";

describe("buffer options panel chrome", () => {
  it("fills the side panel with one scrolling body and a wrapping action footer", () => {
    expect(bufferOptionsShellClass).toContain("flex");
    expect(bufferOptionsShellClass).toContain("h-full");
    expect(bufferOptionsShellClass).toContain("min-h-0");
    expect(bufferOptionsShellClass).toContain("flex-col");
    expect(bufferOptionsShellClass).toContain("bg-shell-ribbon");
    expect(bufferOptionsBodyClass).toContain("min-h-0");
    expect(bufferOptionsBodyClass).toContain("flex-1");
    expect(bufferOptionsBodyClass).toContain("overflow-y-auto");
    expect(bufferOptionsBodyClass).toContain("bg-shell-ribbon");
    expect(bufferOptionsBodyClass).toContain("p-3");
    expect(bufferOptionsFooterClass).toContain("flex");
    expect(bufferOptionsFooterClass).toContain("shrink-0");
    expect(bufferOptionsFooterClass).toContain("flex-wrap");
    expect(bufferOptionsFooterClass).toContain("gap-2");
    expect(bufferOptionsFooterClass).toContain("border-t");
    expect(bufferOptionsFooterClass).toContain("border-shell-border");
    expect(bufferOptionsFooterClass).toContain("bg-white");
    expect(bufferOptionsFooterClass).toContain("p-3");
  });

  it("places the 40 px buffer tile and 16 px heading in a white card", () => {
    expect(bufferOptionsCardClass).toContain("rounded-card");
    expect(bufferOptionsCardClass).toContain("border-shell-border");
    expect(bufferOptionsCardClass).toContain("bg-white");
    expect(bufferOptionsCardClass).toContain("p-3");
    expect(bufferOptionsIconTileClass).toContain("size-10");
    expect(bufferOptionsIconTileClass).toContain("bg-blue-50");
    expect(bufferOptionsIconTileClass).toContain("text-primary");
    expect(bufferOptionsHeadingClass).toContain("text-sm");
    expect(bufferOptionsHeadingClass).toContain("font-semibold");
    expect(bufferOptionsHeadingClass).toContain("leading-[22px]");
    expect(bufferOptionsHeadingClass).toContain("text-shell-text");
  });

  it("stacks labelled full-width 40 px fields and a 40 px sketch row", () => {
    expect(bufferOptionsLabelClass).toContain("text-sm");
    expect(bufferOptionsLabelClass).toContain("font-medium");
    expect(bufferOptionsLabelClass).toContain("text-shell-label");
    expect(bufferOptionsFieldClass).toContain("inputClass");
    expect(bufferOptionsFieldClass).toContain("!min-h-10");
    expect(bufferOptionsFieldClass).toContain("w-full");
    expect(bufferOptionsSketchRowClass).toContain("min-h-10");
    expect(bufferOptionsSketchNoteClass).toContain("text-sm");
    expect(bufferOptionsSketchNoteClass).toContain("leading-[22px]");
    expect(bufferOptionsErrorClass).toContain("text-sm");
    expect(bufferOptionsErrorClass).toContain("leading-[22px]");
    expect(bufferOptionsErrorClass).toContain("text-shell-danger");
  });

  it("keeps Verwijderen as an outlined danger action and Doorgaan as primary", () => {
    expect(bufferOptionsDangerActionClass).toContain("panel-action");
    expect(bufferOptionsDangerActionClass).toContain("panel-action--danger");
    expect(bufferOptionsDangerActionClass).toContain("min-h-10");
    expect(bufferOptionsDangerActionClass).toContain("mr-auto");
    expect(bufferOptionsSecondaryActionClass).toContain("secondary-button");
    expect(bufferOptionsSecondaryActionClass).toContain("min-h-10");
    expect(bufferOptionsPrimaryActionClass).toContain("primary-button");
    expect(bufferOptionsPrimaryActionClass).toContain("min-h-10");
  });

  it("keeps the grouped results menu inside a narrow panel", () => {
    expect(bufferGroupMenuClass).toContain("w-full");
    expect(bufferGroupMenuClass).toContain("max-h-[min(55vh,400px)]");
    expect(bufferGroupMenuClass).toContain("overflow-y-auto");
    expect(bufferGroupMenuClass).toContain("shadow-jubilation");
  });
});
