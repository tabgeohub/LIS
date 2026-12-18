import { describe, expect, it } from "vitest";
import { chooseVisibleRibbonItems, groupOverflowItems } from "./ribbonOverflow";
import { compactRibbonLabel } from "./ribbonCompactLabels";

describe("ribbon overflow", () => {
  const base = {
    widths: { create: 100, draw: 80, plan: 100, extra: 120, remove: 140 },
    orderedIds: ["create", "draw", "plan", "extra", "remove"],
    requiredIds: ["create", "draw", "plan"],
    fixedWidth: 200,
    overflowWidth: 70,
    gap: 4,
  };
  it("keeps all commands when they fit", () => {
    expect(chooseVisibleRibbonItems({ ...base, available: 760 })).toEqual(base.orderedIds);
  });
  it("keeps required commands and moves lower priority commands into overflow", () => {
    expect(chooseVisibleRibbonItems({ ...base, available: 650 })).toEqual(["create", "draw", "plan"]);
  });
  it("retains the required actions even at extreme zoom", () => {
    expect(chooseVisibleRibbonItems({ ...base, available: 200 })).toEqual(["create", "draw", "plan"]);
  });
  it("does not move actions before measurement is available", () => {
    expect(chooseVisibleRibbonItems({ ...base, widths: {}, available: 500 })).toEqual(base.orderedIds);
  });
  it("keeps every command reachable exactly once after overflow starts", () => {
    const total = base.fixedWidth + base.orderedIds.reduce((sum, id) => sum + base.widths[id as keyof typeof base.widths] + base.gap, 0);
    const fitted = chooseVisibleRibbonItems({ ...base, available: total });
    const overflowed = chooseVisibleRibbonItems({ ...base, available: total - 1 });
    const restored = chooseVisibleRibbonItems({ ...base, available: total + 40 });
    expect(fitted).toEqual(base.orderedIds);
    expect(overflowed).not.toEqual(base.orderedIds);
    const overflowIds = base.orderedIds.filter((id) => !overflowed.includes(id));
    expect([...overflowed, ...overflowIds].sort()).toEqual([...base.orderedIds].sort());
    expect(new Set([...overflowed, ...overflowIds]).size).toBe(base.orderedIds.length);
    expect(restored).toEqual(base.orderedIds);
  });
  it("keeps the required commands when the ribbon is narrower than those tools", () => {
    const visible = chooseVisibleRibbonItems({ ...base, available: 180 });
    expect(visible).toEqual(base.requiredIds);
  });
  it("does not skip a wide command to show a later smaller one", () => {
    const visible = chooseVisibleRibbonItems({
      ...base,
      widths: { create: 100, draw: 80, plan: 100, extra: 120, remove: 40 },
      available: 650,
    });
    expect(visible).toEqual(["create", "draw", "plan"]);
  });
});

describe("overflow menu grouping", () => {
  it("keeps deletion separate from the other overflow commands", () => {
    const grouped = groupOverflowItems(
      [
        { id: "reuseFlightPlan" },
        { id: "removeFlightPlan" },
        { id: "viewPlan" },
      ],
      ["enrichedAddPoint"]
    );
    expect(grouped.ordinary.map((item) => item.id)).toEqual(["reuseFlightPlan", "viewPlan"]);
    expect(grouped.destructive.map((item) => item.id)).toEqual(["removeFlightPlan"]);
  });
});

describe("compact ribbon labels", () => {
  it("uses the short preparation labels and keeps the full wording available as a fallback", () => {
    expect(compactRibbonLabel("enrichedAddPoint")).toBe("Nieuw aandachtspunt");
    expect(compactRibbonLabel("tekengereedschap")).toBe("Tekenen");
    expect(compactRibbonLabel("flightPlan")).toBe("Vluchtplan aanmaken");
    expect(compactRibbonLabel("reuseFlightPlan")).toBe("Hergebruiken");
    expect(compactRibbonLabel("prepareFlightPlan")).toBe("Voorbereiding afronden");
    expect(compactRibbonLabel("addPoint")).toBe("Aandachtspunt toevoegen");
    expect(compactRibbonLabel("removeFlightPlan")).toBe("Vluchtplan verwijderen");
    expect(compactRibbonLabel("viewPlan")).toBe("Vluchtplaninformatie");
    expect(compactRibbonLabel("aandachtspuntenFilteren")).toBe("Filteren");
    expect(compactRibbonLabel("herstelFilter")).toBeUndefined();
    expect(compactRibbonLabel("templateFlights")).toBeUndefined();
  });
});
