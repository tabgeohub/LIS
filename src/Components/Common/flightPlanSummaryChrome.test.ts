import { describe, expect, it } from "vitest";
import {
  flightPlanListCountClass,
  flightPlanStatusTagClass,
  flightPlanSummaryBodyClass,
  flightPlanSummaryClass,
  flightPlanSummaryCountClass,
  flightPlanSummaryDateClass,
  flightPlanSummaryHeaderClass,
  flightPlanSummaryMetaRowClass,
  flightPlanSummaryTagClass,
  flightPlanSummaryTitleClass,
  flightPlanSummaryTitleRowClass,
} from "./flightPlanSummaryChrome";

const readable = "text-sm";
const line = "leading-[22px]";

describe("flight-plan summary readability", () => {
  it("keeps 600-weight titles at 16 px / 22 px in #1E293B", () => {
    expect(flightPlanSummaryTitleClass).toContain(readable);
    expect(flightPlanSummaryTitleClass).toContain("font-semibold");
    expect(flightPlanSummaryTitleClass).toContain(line);
    expect(flightPlanSummaryTitleClass).toContain("text-shell-text");
    expect(flightPlanSummaryTitleClass).not.toContain("text-slate-900");
    expect(flightPlanSummaryTitleClass).not.toContain("leading-5");
  });

  it("sets dates, descriptions, tags and counts to 16 px / 22 px", () => {
    for (const value of [
      flightPlanSummaryDateClass,
      flightPlanSummaryBodyClass,
      flightPlanSummaryMetaRowClass,
      flightPlanSummaryTagClass,
      flightPlanSummaryCountClass,
      flightPlanListCountClass,
      flightPlanStatusTagClass,
    ]) {
      expect(value).toContain(readable);
      expect(value).toContain(line);
      expect(value).not.toContain("text-xs");
      expect(value).not.toContain("text-[11px]");
      expect(value).not.toContain("text-[13px]");
    }
  });

  it("keeps quieter metadata on a passing selected-card color", () => {
    expect(flightPlanSummaryDateClass).toContain("text-shell-label");
    expect(flightPlanSummaryBodyClass).toContain("text-shell-label");
    expect(flightPlanSummaryMetaRowClass).toContain("text-shell-label");
    expect(flightPlanListCountClass).toContain("text-shell-label");
    expect(flightPlanSummaryDateClass).not.toContain("text-slate-500");
    expect(flightPlanSummaryDateClass).not.toContain("text-shell-caption");
  });

  it("uses tabular numbers for dates and counts", () => {
    expect(flightPlanSummaryDateClass).toContain("tabular-nums");
    expect(flightPlanSummaryCountClass).toContain("tabular-nums");
    expect(flightPlanListCountClass).toContain("tabular-nums");
  });

  it("keeps the calendar date together and lets title and date wrap onto separate lines", () => {
    expect(flightPlanSummaryDateClass).toContain("whitespace-nowrap");
    expect(flightPlanSummaryDateClass).toContain("inline-flex");
    expect(flightPlanSummaryHeaderClass).toContain("flex-wrap");
    expect(flightPlanSummaryTitleRowClass).toContain("min-w-0");
    expect(flightPlanSummaryClass).toContain("gap-2");
    expect(flightPlanSummaryClass).toContain("min-w-0");
    expect(flightPlanSummaryClass).not.toContain("gap-1.5");
  });

  it("aligns stacked metadata with the title instead of the icon", () => {
    expect(flightPlanSummaryBodyClass).not.toContain("pl-9");
    expect(flightPlanSummaryMetaRowClass).not.toContain("pl-9");
    expect(flightPlanSummaryTitleRowClass).toContain("flex-col");
  });
});
