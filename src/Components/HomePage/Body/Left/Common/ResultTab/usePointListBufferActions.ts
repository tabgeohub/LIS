import { useMapViewState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { isValidBufferDistance } from "../bufferOptions/bufferDistance";
import type { BufferUnitOptionValue } from "../bufferOptions/bufferUnitOptions";
import { runPointListBuffer } from "./runPointListBuffer";

export function usePointListBufferActions(input: {
  distance: number;
  unit: BufferUnitOptionValue;
  setFase: (value: string) => void;
}) {
  const logAction = useLogAction();
  const { mapView, graphicsLayer } = useMapViewState();
  const { pointsTable } = useOpenTable();

  return {
    onClear: () => graphicsLayer?.removeAll(),
    onCancel: () => input.setFase("list"),
    onBuffer: () => {
      if (!isValidBufferDistance(input.distance)) return;
      runPointListBuffer({
        graphicsLayer,
        pointsTable,
        distance: input.distance,
        unit: input.unit,
        spatialReference: mapView?.spatialReference,
        setFase: input.setFase,
        logAction,
      });
    },
  };
}
