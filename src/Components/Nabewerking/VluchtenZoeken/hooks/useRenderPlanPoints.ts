/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useMapViewState } from "hooks/zustand/ui";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { createPointGraphics } from "@helpers/ArcGISHelpers/createPointGraphic";
import { validateMapView } from "@helpers/ArcGISHelpers/validateMapView";
import { replaceGraphics } from "@helpers/ArcGISHelpers/replaceGraphics";
import {
  LIS_MARKER_BLUE,
  LIS_MARKER_OUTLINE,
  LIS_MARKER_OUTLINE_WIDTH,
  LIS_MARKER_SIZE,
} from "@helpers/ArcGISHelpers/presentationSymbology";

/**
 * Hook to render plan points on the map
 * Always renders plan points when in Step2, regardless of action
 */
export function useRenderPlanPoints() {
  const { selectedPlan } = useFinishedPlansState();
  const { mapView, pointsGraphicsLayer } = useMapViewState();

  useEffect(() => {
    if (!validateMapView(mapView, pointsGraphicsLayer) || !selectedPlan?.points_data) return;

    const graphics = createPointGraphics(selectedPlan.points_data.filter((p) => p !== null), {
      symbolOptions: {
        color: LIS_MARKER_BLUE,
        size: LIS_MARKER_SIZE,
        style: "circle",
        outlineColor: LIS_MARKER_OUTLINE,
        outlineWidth: LIS_MARKER_OUTLINE_WIDTH,
      },
      transformCoordinates: true,
    });

    replaceGraphics(pointsGraphicsLayer, graphics);
  }, [selectedPlan?.points_data, mapView, pointsGraphicsLayer]);
}

