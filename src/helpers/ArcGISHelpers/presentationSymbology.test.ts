import { describe, expect, it } from "vitest";
import { applyZoomButtonLabels, MAP_ZOOM_LABELS } from "./mapZoomLabels";
import {
  LIS_MARKER_BLUE,
  LIS_MARKER_OUTLINE_WIDTH,
  LIS_MARKER_SIZE,
  LIS_POLYGON_FILL,
  LIS_POLYGON_OUTLINE_WIDTH,
} from "./presentationSymbology";

describe("map chrome labels and presentation symbols", () => {
  it("names the existing zoom buttons in Dutch", () => {
    const buttons = [0, 1].map(() => {
      const attrs: Record<string, string> = {};
      return {
        title: "",
        setAttribute(name: string, value: string) {
          attrs[name] = value;
        },
        attrs,
      };
    });

    applyZoomButtonLabels(buttons);

    expect(buttons.map((button) => button.title)).toEqual([...MAP_ZOOM_LABELS]);
    expect(buttons[0].attrs["aria-label"]).toBe("Inzoomen");
    expect(buttons[1].attrs["aria-label"]).toBe("Uitzoomen");
  });

  it("uses brand blue markers with a white-contrast outline in the 8-12px range", () => {
    expect(LIS_MARKER_BLUE).toEqual([31, 115, 217, 1]);
    expect(LIS_MARKER_SIZE).toBeGreaterThanOrEqual(8);
    expect(LIS_MARKER_SIZE).toBeLessThanOrEqual(12);
    expect(LIS_MARKER_OUTLINE_WIDTH).toBeGreaterThanOrEqual(1.5);
    expect(LIS_MARKER_OUTLINE_WIDTH).toBeLessThanOrEqual(2);
  });

  it("uses a translucent brand fill and a 1.5-2px polygon outline", () => {
    expect(LIS_POLYGON_FILL[3]).toBeGreaterThanOrEqual(0.08);
    expect(LIS_POLYGON_FILL[3]).toBeLessThanOrEqual(0.15);
    expect(LIS_POLYGON_OUTLINE_WIDTH).toBeGreaterThanOrEqual(1.5);
    expect(LIS_POLYGON_OUTLINE_WIDTH).toBeLessThanOrEqual(2);
  });
});
