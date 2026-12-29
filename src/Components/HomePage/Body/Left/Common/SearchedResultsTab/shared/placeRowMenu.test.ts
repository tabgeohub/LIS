import { describe, expect, it } from "vitest";
import { placeRowMenu } from "./placeRowMenu";

const place = (input: Partial<Parameters<typeof placeRowMenu>[0]> = {}) =>
  placeRowMenu({
    row: { top: 100, bottom: 200 },
    panel: { right: 280, width: 280 },
    viewport: { width: 1280, height: 900 },
    contentHeight: 180,
    ...input,
  });

describe("placeRowMenu", () => {
  it("fits a 280 px panel and aligns its right edge inside it", () => {
    expect(place()).toEqual({ top: 200, left: 4, width: 272, maxHeight: 400 });
  });

  it("stops at 360 px in a wide panel", () => {
    const menu = place({ panel: { right: 600, width: 600 } });

    expect(menu.width).toBe(360);
    expect(menu.left + menu.width).toBe(596);
  });

  it("caps the height at 55% of a short window", () => {
    expect(place({ viewport: { width: 1280, height: 400 } }).maxHeight).toBe(220);
  });

  it("opens above a row when there is no room below it", () => {
    expect(place({ row: { top: 700, bottom: 800 } }).top).toBe(520);
  });

  it("stays inside a window with room neither below nor above the row", () => {
    const menu = place({
      row: { top: 100, bottom: 260 },
      viewport: { width: 1280, height: 320 },
    });

    expect(menu.maxHeight).toBe(176);
    expect(menu.top + menu.maxHeight).toBeLessThanOrEqual(312);
    expect(menu.top).toBeGreaterThanOrEqual(8);
  });

  it("stays on screen when the row reaches past the bottom edge", () => {
    const menu = place({ row: { top: 1100, bottom: 1300 } });

    expect(menu.top + 180).toBeLessThanOrEqual(892);
  });

  it("never leaves a narrow window", () => {
    const menu = place({
      panel: { right: 400, width: 400 },
      viewport: { width: 320, height: 900 },
    });

    expect(menu.left).toBeGreaterThanOrEqual(8);
    expect(menu.left + menu.width).toBeLessThanOrEqual(312);
  });
});
