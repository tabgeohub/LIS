export const BUFFER_DISTANCE_ERROR = "Voer een afstand groter dan 0 in.";

export function parseBufferDistanceInput(value: string): number {
  if (value.trim() === "") return Number.NaN;
  return Number(value);
}

export function isValidBufferDistance(distance: number): boolean {
  return Number.isFinite(distance) && distance > 0;
}
