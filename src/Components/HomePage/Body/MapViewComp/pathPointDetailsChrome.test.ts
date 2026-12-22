import { describe, expect, it } from "vitest";
import {
  pathPointDetailLabelClass,
  pathPointDetailRowClass,
  pathPointDetailStackedRowClass,
  pathPointDetailValueClass,
  pathPointDetailsBodyClass,
  pathPointDetailsCloseClass,
  pathPointDetailsHeaderClass,
  pathPointDetailsPanelClass,
  pathPointDetailsTitleClass,
  pathPointHoverChipClass,
  pathPointHoverKindClass,
  pathPointHoverLabelClass,
} from "./pathPointDetailsChrome";
import { buildPathPointDetailRows } from "./buildPathPointDetailRows";
import { shouldStackPathPointDetailRows } from "./shouldStackPathPointDetailRows";
import type { PathPointType } from "hooks/zustand/ui";

const samplePoint: PathPointType = {
  longitude: 4.123456,
  latitude: 52.987654,
  altitude: 123.4,
  speed: 45.6789,
  rotationAngle: 12.3,
  planId: "88",
  vluchtnummer: "NN-LONG-FLIGHT-NAME-2026-DEC-22-EXTRA",
};

describe("Padpuntdetails overlay chrome", () => {
  it("keeps a 300 px white floating panel inside the map and clear of the map controls", () => {
    expect(pathPointDetailsPanelClass).toContain("absolute");
    expect(pathPointDetailsPanelClass).toContain("right-14");
    expect(pathPointDetailsPanelClass).toContain("top-3");
    expect(pathPointDetailsPanelClass).toContain("w-[300px]");
    expect(pathPointDetailsPanelClass).toContain("max-w-[calc(100%-4.5rem)]");
    expect(pathPointDetailsPanelClass).toContain("max-h-[calc(100%-1rem)]");
    expect(pathPointDetailsPanelClass).toContain("rounded-panel");
    expect(pathPointDetailsPanelClass).toContain("border-shell-border");
    expect(pathPointDetailsPanelClass).toContain("bg-white");
    expect(pathPointDetailsPanelClass).toContain("shadow-jubilation");
    expect(pathPointDetailsPanelClass).toContain("flex");
    expect(pathPointDetailsPanelClass).toContain("flex-col");
    expect(pathPointDetailsPanelClass).toContain("overflow-hidden");
    expect(pathPointDetailsPanelClass).not.toContain("w-[220px]");
  });

  it("keeps Padpuntdetails and a 36 px Sluiten control on one header row with visible focus", () => {
    expect(pathPointDetailsHeaderClass).toContain("flex");
    expect(pathPointDetailsHeaderClass).toContain("items-center");
    expect(pathPointDetailsHeaderClass).toContain("justify-between");
    expect(pathPointDetailsHeaderClass).toContain("flex-nowrap");
    expect(pathPointDetailsHeaderClass).toContain("border-shell-border");
    expect(pathPointDetailsTitleClass).toContain("text-sm");
    expect(pathPointDetailsTitleClass).toContain("font-semibold");
    expect(pathPointDetailsTitleClass).toContain("text-shell-text");
    expect(pathPointDetailsTitleClass).toContain("whitespace-nowrap");
    expect(pathPointDetailsCloseClass).toContain("h-9");
    expect(pathPointDetailsCloseClass).toContain("w-9");
    expect(pathPointDetailsCloseClass).toContain("focus-visible:outline");
    expect(pathPointDetailsCloseClass).toContain("focus-visible:outline-2");
    expect(pathPointDetailsCloseClass).not.toContain("h-7");
    expect(pathPointDetailsCloseClass).not.toContain("focus-visible:outline-none");
  });

  it("uses 16 px label and value rows, dividers, tabular numerals, wrapping, and stacked rows under 260 px", () => {
    expect(pathPointDetailsBodyClass).toContain("min-h-0");
    expect(pathPointDetailsBodyClass).toContain("flex-1");
    expect(pathPointDetailsBodyClass).toContain("overflow-y-auto");
    expect(pathPointDetailsBodyClass).toContain("px-3");
    expect(pathPointDetailRowClass).toContain("grid");
    expect(pathPointDetailRowClass).toContain("grid-cols-2");
    expect(pathPointDetailStackedRowClass).toContain("grid-cols-1");
    expect(pathPointDetailRowClass).toContain("py-1.5");
    expect(pathPointDetailStackedRowClass).toContain("py-1.5");
    expect(pathPointDetailRowClass).toContain("border-b");
    expect(pathPointDetailRowClass).toContain("border-shell-border");
    expect(pathPointDetailLabelClass).toContain("text-sm");
    expect(pathPointDetailLabelClass).toContain("leading-[22px]");
    expect(pathPointDetailLabelClass).toContain("font-medium");
    expect(pathPointDetailLabelClass).toContain("text-shell-label");
    expect(pathPointDetailValueClass).toContain("text-sm");
    expect(pathPointDetailValueClass).toContain("leading-[22px]");
    expect(pathPointDetailValueClass).toContain("font-semibold");
    expect(pathPointDetailValueClass).toContain("text-shell-text");
    expect(pathPointDetailValueClass).toContain("tabular-nums");
    expect(pathPointDetailValueClass).toContain("break-words");
    expect(pathPointDetailLabelClass).not.toContain("text-[12px]");
    expect(pathPointDetailValueClass).not.toContain("text-[13px]");
  });

  it("keeps the hover chip compact with 16 px type for the object kind and label", () => {
    expect(pathPointHoverChipClass).toContain("rounded-control");
    expect(pathPointHoverChipClass).toContain("border-shell-border");
    expect(pathPointHoverChipClass).toContain("bg-white");
    expect(pathPointHoverChipClass).toContain("px-3");
    expect(pathPointHoverChipClass).toContain("py-2");
    expect(pathPointHoverKindClass).toContain("text-sm");
    expect(pathPointHoverKindClass).toContain("leading-[22px]");
    expect(pathPointHoverKindClass).toContain("text-shell-label");
    expect(pathPointHoverLabelClass).toContain("text-sm");
    expect(pathPointHoverLabelClass).toContain("leading-[22px]");
    expect(pathPointHoverLabelClass).toContain("font-semibold");
    expect(pathPointHoverLabelClass).toContain("text-shell-text");
    expect(pathPointHoverKindClass).not.toContain("text-xs");
  });
});

describe("Padpuntdetails field values", () => {
  it("keeps the six fields, four-decimal coordinates, units, and the stored flight name", () => {
    expect(buildPathPointDetailRows(samplePoint)).toEqual([
      { label: "Vluchtnummer", value: "NN-LONG-FLIGHT-NAME-2026-DEC-22-EXTRA" },
      { label: "Breedtegraad", value: "52.9877" },
      { label: "Lengtegraad", value: "4.1235" },
      { label: "Hoogte", value: "123.4000 m" },
      { label: "Snelheid", value: "45.6789 u" },
      { label: "Rotatiehoek", value: "12.3000°" },
    ]);
  });

  it("stacks label and value rows when the overlay is narrower than 260 px", () => {
    expect(shouldStackPathPointDetailRows(259)).toBe(true);
    expect(shouldStackPathPointDetailRows(260)).toBe(false);
    expect(shouldStackPathPointDetailRows(300)).toBe(false);
  });
});
