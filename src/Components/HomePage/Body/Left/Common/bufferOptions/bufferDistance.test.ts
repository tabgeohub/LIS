import { describe, expect, it } from "vitest";
import {
  BUFFER_DISTANCE_ERROR,
  isValidBufferDistance,
  parseBufferDistanceInput,
} from "./bufferDistance";
import { BUFFER_UNIT_OPTIONS } from "./bufferUnitOptions";
import { resolveSearchedBufferCancelFase } from "./resolveSearchedBufferCancelFase";
import { resolveSearchedBufferSources } from "./resolveSearchedBufferSources";

describe("buffer distance validation", () => {
  it("rejects empty, zero, negative, and non-finite distances", () => {
    expect(isValidBufferDistance(parseBufferDistanceInput(""))).toBe(false);
    expect(isValidBufferDistance(parseBufferDistanceInput("0"))).toBe(false);
    expect(isValidBufferDistance(parseBufferDistanceInput("-2"))).toBe(false);
    expect(isValidBufferDistance(parseBufferDistanceInput("abc"))).toBe(false);
    expect(isValidBufferDistance(Number.NaN)).toBe(false);
    expect(isValidBufferDistance(Number.POSITIVE_INFINITY)).toBe(false);
  });

  it("accepts a positive finite distance", () => {
    expect(isValidBufferDistance(parseBufferDistanceInput("1.5"))).toBe(true);
    expect(isValidBufferDistance(25)).toBe(true);
  });

  it("keeps the invalid-distance message at body size copy", () => {
    expect(BUFFER_DISTANCE_ERROR).toBe("Voer een afstand groter dan 0 in.");
  });
});

describe("buffer unit options", () => {
  it("keeps the existing unit labels and values for both buffer flows", () => {
    expect(BUFFER_UNIT_OPTIONS).toEqual([
      { value: "kilometers", label: "Kilometers (km)" },
      { value: "feet", label: "Voet (ft)" },
      { value: "yards", label: "Yards (yd)" },
      { value: "meters", label: "Meters (m)" },
      { value: "miles", label: "Mijlen (mi)" },
      { value: "nautical-miles", label: "Zeemijlen (NM)" },
    ]);
  });
});

describe("searched buffer cancel target", () => {
  it("returns to the screen that opened the buffer form", () => {
    expect(resolveSearchedBufferCancelFase("all")).toBe("all");
    expect(resolveSearchedBufferCancelFase("points")).toBe("points");
    expect(resolveSearchedBufferCancelFase("flightPlans")).toBe("flightPlans");
  });

  it("falls back to the search overview instead of the unrendered list phase", () => {
    expect(resolveSearchedBufferCancelFase("list")).toBe("all");
    expect(resolveSearchedBufferCancelFase("buffer")).toBe("all");
    expect(resolveSearchedBufferCancelFase(undefined)).toBe("all");
  });
});

describe("searched buffer source selection", () => {
  it("buffers only the requested source, or both when the overview menu is used", () => {
    expect(resolveSearchedBufferSources("points")).toEqual({
      includePoints: true,
      includePlans: false,
    });
    expect(resolveSearchedBufferSources("flightPlans")).toEqual({
      includePoints: false,
      includePlans: true,
    });
    expect(resolveSearchedBufferSources("")).toEqual({
      includePoints: true,
      includePlans: true,
    });
  });
});
