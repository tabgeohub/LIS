import { describe, expect, it } from "vitest";
import {
  observationDetailBodyClass,
  observationDetailCardClass,
  observationDetailFooterClass,
  observationDetailHeadingClass,
  observationDetailLabelClass,
  observationDetailShellClass,
  observationDetailValueClass,
  observationFooterActionsClass,
  observationFooterDeleteClass,
  observationFooterNavClass,
  observationFooterSaveClass,
} from "./observationEditChrome";

describe("observation detail chrome", () => {
  it("fills the side panel with one scrolling body and a wrapping action footer", () => {
    expect(observationDetailShellClass).toContain("flex");
    expect(observationDetailShellClass).toContain("h-full");
    expect(observationDetailShellClass).toContain("min-h-0");
    expect(observationDetailShellClass).toContain("flex-col");
    expect(observationDetailShellClass).toContain("bg-shell-ribbon");
    expect(observationDetailBodyClass).toContain("min-h-0");
    expect(observationDetailBodyClass).toContain("flex-1");
    expect(observationDetailBodyClass).toContain("overflow-y-auto");
    expect(observationDetailBodyClass).toContain("bg-shell-ribbon");
    expect(observationDetailBodyClass).toContain("p-3");
    expect(observationDetailFooterClass).toContain("flex-wrap");
    expect(observationDetailFooterClass).toContain("gap-2");
    expect(observationDetailFooterClass).toContain("border-t");
    expect(observationDetailFooterClass).toContain("border-shell-border");
    expect(observationDetailFooterClass).toContain("bg-white");
    expect(observationDetailFooterClass).toContain("p-3");
    expect(observationDetailFooterClass).not.toContain("overflow-x-auto");
  });

  it("keeps the flight and observation cards separate with 16 px labels and values", () => {
    expect(observationDetailCardClass).toContain("rounded-card");
    expect(observationDetailCardClass).toContain("border-shell-border");
    expect(observationDetailCardClass).toContain("bg-white");
    expect(observationDetailCardClass).toContain("p-3");
    expect(observationDetailHeadingClass).toContain("text-sm");
    expect(observationDetailHeadingClass).toContain("font-semibold");
    expect(observationDetailLabelClass).toContain("text-sm");
    expect(observationDetailLabelClass).toContain("font-medium");
    expect(observationDetailLabelClass).toContain("text-shell-label");
    expect(observationDetailValueClass).toContain("text-sm");
    expect(observationDetailValueClass).toContain("text-shell-text");
  });

  it("keeps Vorige left, wraps the remaining actions, and uses red delete and blue save", () => {
    expect(observationFooterNavClass).toContain("secondary-button");
    expect(observationFooterNavClass).toContain("!min-h-10");
    expect(observationFooterDeleteClass).toContain("danger-button");
    expect(observationFooterSaveClass).toContain("primary-button");
    expect(observationFooterActionsClass).toContain("flex-wrap");
    expect(observationFooterActionsClass).toContain("ml-auto");
  });
});
