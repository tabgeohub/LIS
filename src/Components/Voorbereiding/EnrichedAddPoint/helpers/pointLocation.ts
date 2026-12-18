import { getTransformedCoordinates } from "@helpers/ArcGISHelpers/getTransformedCoordinates";
import type { SpatialReference } from "Types";
import type { EnrichedPointValues } from "../state/enrichedPointStateTypes";

export type Location = Pick<EnrichedPointValues, "xCoord" | "yCoord" | "longitude" | "latitude">;

export function hasLocation(point: Location) {
  // The shared store resets both coordinate systems to zero.
  return point.xCoord !== 0 || point.yCoord !== 0 || point.longitude !== 0 || point.latitude !== 0;
}

export function resolveLocation(system: SpatialReference, x: number, y: number): Location | null {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  if (system === "WGS84" && (Math.abs(x) > 180 || Math.abs(y) > 90)) return null;
  try {
    const other = getTransformedCoordinates({
      fromProjection: system, toProjection: system === "RD" ? "WGS84" : "RD", x, y,
    });
    if (!Number.isFinite(other.x) || !Number.isFinite(other.y)) return null;
    const point = system === "RD"
      ? { xCoord: x, yCoord: y, longitude: other.x, latitude: other.y }
      : { xCoord: other.x, yCoord: other.y, longitude: x, latitude: y };
    return Math.abs(point.longitude) <= 180 && Math.abs(point.latitude) <= 90 ? point : null;
  } catch {
    return null;
  }
}

export function parseCoordinate(value: string) {
  const decimal = value.trim().replace(",", ".");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(decimal) ? Number(decimal) : NaN;
}
