import { describe, expect, it } from "vitest";
import { fractionForTableHeight, resolveBottomPanelLayout } from "./bottomPanelSizing";
import { fractionFromDrag } from "./bottomPanelResize";

describe("bottom panel sizing", () => {
  it.each([
    [747, false, 0.55, 0, 747],
    [747, true, 0.55, 411, 336],
    [747, true, 0.9, 567, 180],
    [747, true, 0, 120, 627],
    [300, true, 0.9, 120, 180],
    [250, true, 0.9, 100, 150],
  ])("splits a %spx workspace with open=%s and fraction=%s", (workspaceHeight, openTable, panelFraction, tableHeight, mapHeight) => {
    expect(resolveBottomPanelLayout({ workspaceHeight, openTable, panelFraction }))
      .toMatchObject({ tableHeight, mapHeight });
  });

  it("defers zero or invalid measurements and handles invalid fractions", () => {
    expect(resolveBottomPanelLayout({ workspaceHeight: 0, openTable: true, panelFraction: 0.5 })).toBeNull();
    expect(resolveBottomPanelLayout({ workspaceHeight: NaN, openTable: true, panelFraction: 0.5 })).toBeNull();
    expect(resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: NaN })?.tableHeight).toBe(411);
  });

  it("keeps both sections visible even in a very short workspace", () => {
    for (const workspaceHeight of [1, 10, 40, 299, 300, 747, 3000]) {
      const layout = resolveBottomPanelLayout({ workspaceHeight, openTable: true, panelFraction: 5 })!;
      expect(layout.mapHeight).toBeGreaterThan(0);
      expect(layout.tableHeight).toBeGreaterThan(0);
      expect(layout.mapHeight + layout.tableHeight).toBeCloseTo(workspaceHeight);
    }
  });

  it("reapplies a chosen fraction after resize and reopening", () => {
    const original = resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: 0.4 })!;
    const resized = resolveBottomPanelLayout({ workspaceHeight: 1000, openTable: true, panelFraction: 0.4 })!;
    const reopened = resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: 0.4 })!;
    expect(original.tableHeight).toBe(299);
    expect(resized.tableHeight).toBe(400);
    expect(reopened.tableHeight).toBe(original.tableHeight);
  });

  it("starts dragging from the clamped size and obeys the same bounds as keyboard actions", () => {
    const layout = resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: 0.9 })!;
    const movedDown = fractionFromDrag({ startY: 100, clientY: 110, startTableHeight: layout.tableHeight, layout });
    expect(resolveBottomPanelLayout({ workspaceHeight: 747, openTable: true, panelFraction: movedDown })?.tableHeight).toBe(557);
    expect(fractionFromDrag({ startY: 100, clientY: -10000, startTableHeight: layout.tableHeight, layout })).toBe(layout.maxTableHeight / 747);
    expect(fractionFromDrag({ startY: 100, clientY: 10000, startTableHeight: layout.tableHeight, layout })).toBe(layout.minTableHeight / 747);
    expect(fractionForTableHeight(0, layout)).toBe(layout.minTableHeight / 747);
  });
});
