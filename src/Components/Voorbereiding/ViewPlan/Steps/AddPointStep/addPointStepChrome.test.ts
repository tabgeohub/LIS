import { describe, expect, it } from "vitest";
import {
  addPointBodyClass,
  addPointCoordinateCardClass,
  addPointCoordinateFieldClass,
  addPointCoordinateLabelClass,
  addPointCoordinatePairClass,
  addPointFooterClass,
  addPointLocationCardClass,
  addPointLocationInstructionClass,
  addPointLocationPinClass,
  addPointSearchShellClass,
  addPointSelectedPanelClass,
  addPointShellClass,
  addPointWarningClass,
  addPointWarningIconClass,
  canLayoutCoordinatePairInTwoColumns,
  formatAddPointSelection,
} from "./addPointStepChrome";

describe("add-point panel chrome", () => {
  it("fills the side panel with one scrolling body and a wrapping action footer", () => {
    expect(addPointShellClass).toContain("flex");
    expect(addPointShellClass).toContain("h-full");
    expect(addPointShellClass).toContain("min-h-0");
    expect(addPointShellClass).toContain("flex-col");
    expect(addPointBodyClass).toContain("min-h-0");
    expect(addPointBodyClass).toContain("flex-1");
    expect(addPointBodyClass).toContain("overflow-y-auto");
    expect(addPointBodyClass).toContain("bg-shell-ribbon");
    expect(addPointBodyClass).toContain("p-3");
    expect(addPointFooterClass).toContain("border-t");
    expect(addPointFooterClass).toContain("border-shell-border");
    expect(addPointFooterClass).toContain("bg-white");
    expect(addPointFooterClass).toContain("p-3");
    expect(addPointFooterClass).toContain("flex-wrap");
    expect(addPointFooterClass).toContain("gap-2");
  });

  it("replaces the unexplained point square with a 40 px pin and a visible instruction", () => {
    expect(addPointLocationPinClass).toContain("size-10");
    expect(addPointLocationPinClass).toContain("bg-blue-50");
    expect(addPointLocationPinClass).toContain("text-primary");
    expect(addPointLocationInstructionClass).toContain("text-sm");
    expect(addPointLocationInstructionClass).not.toContain("text-[12px]");
    expect(addPointLocationCardClass).toContain("rounded-card");
    expect(addPointLocationCardClass).toContain("border-shell-border");
    expect(addPointLocationCardClass).toContain("bg-white");
    expect(addPointLocationCardClass).toContain("p-3");
  });

  it("keeps the search widget full width under the instruction", () => {
    expect(addPointSearchShellClass).toContain("w-full");
    expect(addPointSearchShellClass).toContain("min-w-0");
    expect(addPointSearchShellClass).toContain("[&_.esri-search]:w-full");
    expect(addPointSearchShellClass).toContain("[&_.esri-search__input]:min-w-0");
    expect(addPointSearchShellClass).toContain("[&_.esri-search__input]:w-full");
  });

  it("shows the existing warning as a 16 px pale amber card", () => {
    expect(addPointWarningClass).toContain("text-sm");
    expect(addPointWarningClass).toContain("bg-[#FFFBEB]");
    expect(addPointWarningClass).toContain("border-[#FDE68A]");
    expect(addPointWarningClass).toContain("text-[#78350F]");
    expect(addPointWarningClass).not.toContain("text-[12px]");
    expect(addPointWarningIconClass).toContain("size-5");
  });

  it("marks a valid location with a soft blue selected panel", () => {
    expect(addPointSelectedPanelClass).toContain("bg-[#EFF6FF]");
    expect(addPointSelectedPanelClass).toContain("border-[#1F73D9]");
    expect(addPointSelectedPanelClass).toContain("text-sm");
  });
});

describe("coordinate card layout", () => {
  it("keeps the coordinate system and active pair in one white card", () => {
    expect(addPointCoordinateCardClass).toContain("rounded-card");
    expect(addPointCoordinateCardClass).toContain("bg-white");
    expect(addPointCoordinateCardClass).toContain("border-shell-border");
    expect(addPointCoordinateCardClass).toContain("p-3");
    expect(addPointCoordinateLabelClass).toContain("text-sm");
    expect(addPointCoordinateLabelClass).toContain("font-medium");
    expect(addPointCoordinateFieldClass).toContain("inputClass");
    expect(addPointCoordinateFieldClass).toContain("w-full");
    expect(addPointCoordinateFieldClass).toContain("tabular-nums");
    expect(addPointCoordinateFieldClass).toContain("min-h-10");
  });

  it("uses two columns only when each field can have 132 px and an 8 px gap", () => {
    expect(addPointCoordinatePairClass).toContain(
      "grid-cols-[repeat(auto-fit,minmax(min(100%,132px),1fr))]"
    );
    expect(addPointCoordinatePairClass).toContain("gap-2");
    expect(canLayoutCoordinatePairInTwoColumns(271)).toBe(false);
    expect(canLayoutCoordinatePairInTwoColumns(272)).toBe(true);
    expect(canLayoutCoordinatePairInTwoColumns(232)).toBe(false);
  });
});

describe("selected location label", () => {
  it("shows the active coordinate system with tabular values", () => {
    expect(
      formatAddPointSelection({
        coordinateSystem: "RD",
        xCoord: 155000.4,
        yCoord: 463000.6,
        longitude: 5.387,
        latitude: 52.156,
      })
    ).toBe("RD · X 155000.40 · Y 463000.60");
    expect(
      formatAddPointSelection({
        coordinateSystem: "WGS84",
        xCoord: 155000,
        yCoord: 463000,
        longitude: 5.387891,
        latitude: 52.156123,
      })
    ).toBe("WGS84 · 52.156123°, 5.387891°");
  });
});
