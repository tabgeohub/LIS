import { describe, expect, it } from "vitest";
import { resolveWorkspacePanelWidths, workspacePanelsNeedSwitch } from "./workspacePanelLayout";

describe("workspace panel widths", () => {
  it("uses the desired width when space permits", () => {
    expect(resolveWorkspacePanelWidths({ width: 1440, desired: { left: 360, right: 360 }, leftOpen: true, rightOpen: true }))
      .toEqual({ left: 360, right: 360 });
  });
  it("reserves room for the map when both panels cannot fit", () => {
    const widths = resolveWorkspacePanelWidths({ width: 600, desired: { left: 360, right: 360 }, leftOpen: true, rightOpen: true });
    expect(widths.left + widths.right).toBe(360);
    expect(widths.left).toBe(180);
  });
  it("does not allocate width to a closed panel", () => {
    expect(resolveWorkspacePanelWidths({ width: 800, desired: { left: 360, right: 360 }, leftOpen: false, rightOpen: true }))
      .toEqual({ left: 0, right: 360 });
  });
  it("keeps a 240 px map when both drawers are open on a narrow workspace", () => {
    const widths = resolveWorkspacePanelWidths({ width: 1024, desired: { left: 360, right: 360 }, leftOpen: true, rightOpen: true });
    expect(1024 - widths.left - widths.right).toBeGreaterThanOrEqual(240);
  });
  it("asks for a panel switch when two 180 px drawers cannot share the remaining width", () => {
    expect(workspacePanelsNeedSwitch({ width: 500, leftOpen: true, rightOpen: true })).toBe(true);
    expect(workspacePanelsNeedSwitch({ width: 1440, leftOpen: true, rightOpen: true })).toBe(false);
    expect(workspacePanelsNeedSwitch({ width: 500, leftOpen: true, rightOpen: false })).toBe(false);
  });
});
