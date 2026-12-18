import { useEffect, useMemo } from "react";
import { useMapViewState, useTabState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import createPoint from "@helpers/ArcGISHelpers/createPoint";
import { useEnrichedPointState } from "./state/useEnrichedPointState";
import { hasLocation } from "./helpers/pointLocation";
import { isNearExistingPoint } from "./Steps/Step2/isNearExistingPoint";

export function useEnrichedAddPointController() {
  const { redGraphicsLayer } = useMapViewState();
  const { setSelectedTab } = useTabState();
  const points = usePointsStore((state) => state.points);
  const state = useEnrichedPointState();
  const { longitude, latitude, step } = state;
  const selected = hasLocation(state);
  const nearPoint = useMemo(() => selected && isNearExistingPoint({
    lon: longitude, lat: latitude, points,
  }), [selected, longitude, latitude, points]);

  useEffect(() => {
    if (!selected || nearPoint || !redGraphicsLayer || redGraphicsLayer.destroyed) return;
    const marker = createPoint(longitude, latitude);
    redGraphicsLayer.add(marker);
    return () => {
      if (!redGraphicsLayer.destroyed) redGraphicsLayer.remove(marker);
    };
  }, [selected, nearPoint, redGraphicsLayer, longitude, latitude]);

  return {
    step,
    nearPoint,
    handleCancel: () => {
      state.reset();
      setSelectedTab("none");
    },
  };
}
