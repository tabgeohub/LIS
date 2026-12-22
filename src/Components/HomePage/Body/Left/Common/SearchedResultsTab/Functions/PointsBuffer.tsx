import { useState } from "react";
import { useMapViewState } from "hooks/zustand/ui";
import {
  bufferFlightPlansOnLayer,
  bufferPointsOnLayer,
} from "@helpers/ArcGISHelpers/bufferGraphics";
import { BufferOptionsForm } from "../../bufferOptions/BufferOptionsForm";
import { isValidBufferDistance } from "../../bufferOptions/bufferDistance";
import { resolveSearchedBufferCancelFase } from "../../bufferOptions/resolveSearchedBufferCancelFase";
import { resolveSearchedBufferSources } from "../../bufferOptions/resolveSearchedBufferSources";
import type { BufferUnitOptionValue } from "../../bufferOptions/bufferUnitOptions";
import type { SearchedResultsTargetProps } from "../shared/searchedResultsTargetProps";

export default function PointsBuffer({
  setFase,
  target,
  pointsData,
  flightPlansData,
  returnFase,
}: SearchedResultsTargetProps & { returnFase?: string }) {
  const { mapView, graphicsLayer } = useMapViewState();

  const [distance, setDistance] = useState<number>(0);
  const [unit, setUnit] = useState<BufferUnitOptionValue>("kilometers");

  const handleBuffer = async () => {
    if (!graphicsLayer || !mapView) return;
    if (!isValidBufferDistance(distance)) return;

    graphicsLayer.removeAll();

    const { includePoints, includePlans } = resolveSearchedBufferSources(target);

    if (includePoints) {
      bufferPointsOnLayer({
        points: pointsData,
        distance,
        unit: unit as "kilometers" | "meters",
        graphicsLayer,
        mapView,
      });
    }

    if (includePlans) {
      bufferFlightPlansOnLayer({
        flightPlans: flightPlansData,
        distance,
        unit: unit as "kilometers" | "meters",
        graphicsLayer,
      });
    }

    setFase("all");
  };

  const handleClear = () => {
    graphicsLayer?.removeAll();
  };

  return (
    <BufferOptionsForm
      distance={distance}
      setDistance={setDistance}
      unit={unit}
      setUnit={setUnit}
      onClear={handleClear}
      onCancel={() => setFase(resolveSearchedBufferCancelFase(returnFase))}
      onBuffer={() => {
        void handleBuffer();
      }}
    />
  );
}
