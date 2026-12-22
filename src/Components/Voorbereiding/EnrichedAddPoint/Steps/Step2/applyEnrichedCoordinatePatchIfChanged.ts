import { applyCoordinateSyncPatchToSetters } from "@helpers/geo/applyCoordinateSyncPatchToSetters";
import type { CoordinateSyncPatch } from "@helpers/geo/buildCoordinateSyncPatch";
import type { CoordinateSyncPatchSetters } from "@helpers/geo/applyCoordinateSyncPatchToSetters";

export function applyEnrichedCoordinatePatchIfChanged(input: {
  patch: CoordinateSyncPatch;
  xCoord: number;
  yCoord: number;
  longitude: number;
  latitude: number;
  setters: CoordinateSyncPatchSetters;
}): boolean {
  if (
    (input.patch.rdX === undefined || Object.is(input.patch.rdX, input.xCoord)) &&
    (input.patch.rdY === undefined || Object.is(input.patch.rdY, input.yCoord)) &&
    (input.patch.latitude === undefined ||
      Object.is(input.patch.latitude, input.latitude)) &&
    (input.patch.longitude === undefined ||
      Object.is(input.patch.longitude, input.longitude))
  ) {
    return false;
  }

  applyCoordinateSyncPatchToSetters(input.patch, input.setters);
  return true;
}
