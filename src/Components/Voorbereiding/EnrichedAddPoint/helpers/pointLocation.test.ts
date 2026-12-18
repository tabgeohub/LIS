import { afterEach, describe, expect, it, vi } from "vitest";
import { hasLocation, parseCoordinate, resolveLocation } from "./pointLocation";
import { useEnrichedPointState, setPointLocation } from "../state/useEnrichedPointState";
import { isNearExistingPoint } from "../Steps/Step2/isNearExistingPoint";
import type { EnrichedPointType } from "Types";

vi.mock("@helpers/ArcGISHelpers/getTransformedCoordinates", () => ({
  getTransformedCoordinates: ({ fromProjection }: { fromProjection: string }) =>
    fromProjection === "RD" ? { x: 5.387, y: 52.156 } : { x: 155000, y: 463000 },
}));

describe("Aandachtspunt location selection", () => {
  afterEach(() => useEnrichedPointState.getState().reset());

  it("accepts decimal commas and periods while keeping empty fields distinct from zero", () => {
    expect(parseCoordinate(" 5,387 ")).toBe(5.387);
    expect(parseCoordinate("52.156")).toBe(52.156);
    expect(parseCoordinate("0")).toBe(0);
    for (const value of ["", " ", "-", "123abc", "1,2,3"]) {
      expect(parseCoordinate(value)).toBeNaN();
    }
  });

  it("stores both coordinate systems and clears the old location on incomplete input", () => {
    const expected = { xCoord: 155000, yCoord: 463000, longitude: 5.387, latitude: 52.156 };
    expect(resolveLocation("RD", 155000, 463000)).toEqual(expected);
    expect(resolveLocation("WGS84", 5.387, 52.156)).toEqual(expected);
    setPointLocation(expected);
    expect(hasLocation(useEnrichedPointState.getState())).toBe(true);
    setPointLocation(resolveLocation("RD", 155000, parseCoordinate("")));
    expect(hasLocation(useEnrichedPointState.getState())).toBe(false);
    expect(useEnrichedPointState.getState().currentPoint).toEqual({ x: 0, y: 0 });
  });

  it("rejects out-of-range or non-finite WGS84 coordinates", () => {
    expect(resolveLocation("WGS84", 181, 52)).toBeNull();
    expect(resolveLocation("WGS84", 5, -91)).toBeNull();
    expect(resolveLocation("WGS84", Infinity, 52)).toBeNull();
  });

  it("blocks points within 50 metres of another point", () => {
    const points = [{ longitude: 5, latitude: 52 }] as EnrichedPointType[];
    expect(isNearExistingPoint({ lon: 5, lat: 52.0004, points })).toBe(true);
    expect(isNearExistingPoint({ lon: 5, lat: 52.0005, points })).toBe(false);
  });
});
