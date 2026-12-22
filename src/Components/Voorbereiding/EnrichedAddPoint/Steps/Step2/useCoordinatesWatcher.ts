import { useCoordinateSystemSync } from "hooks/editPoint/useCoordinateSystemSync";
import { useEnrichedPointState } from "Components/Voorbereiding/EnrichedAddPoint/state/useEnrichedPointState";
import { pickEnrichedCoordinateControls } from "Components/Voorbereiding/EnrichedAddPoint/state/pickEnrichedCoordinateControls";
import { applyEnrichedCoordinatePatchIfChanged } from "./applyEnrichedCoordinatePatchIfChanged";

export default function useCoordinatesWatcher() {
  const coords = pickEnrichedCoordinateControls(useEnrichedPointState());

  useCoordinateSystemSync({
    coordinateSystem: coords.coordinateSystem,
    rdX: coords.xCoord,
    rdY: coords.yCoord,
    latitude: coords.latitude,
    longitude: coords.longitude,
    patchCoords: (patch) => {
      applyEnrichedCoordinatePatchIfChanged({
        patch,
        xCoord: coords.xCoord,
        yCoord: coords.yCoord,
        longitude: coords.longitude,
        latitude: coords.latitude,
        setters: coords,
      });
    },
  });
}
