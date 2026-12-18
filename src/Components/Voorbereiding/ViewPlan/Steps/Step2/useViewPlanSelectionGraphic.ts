import { useEffect } from "react";
import Graphic from "@arcgis/core/Graphic";
import Point from "@arcgis/core/geometry/Point";
import { createGeometryGraphic } from "@helpers/ArcGISHelpers/createGeometryGraphic";
import { useMapViewState, useOpenTable, usePopUpState } from "hooks/zustand/ui";
import { useViewPlanState } from "../../useViewPlanState";

export function useViewPlanSelectionGraphic() {
  const { mapView } = useMapViewState();
  const { pointsTable, geometriesTable } = useOpenTable();
  const { clickedPoint, clickedGeometry, setClickedPoint, setClickedGeometry } = useViewPlanState();
  const { clickedPointId } = usePopUpState();

  useEffect(() => {
    if (!clickedPointId) return;
    const index = pointsTable.findIndex((point) => point.id === clickedPointId);
    if (index < 0) return;
    setClickedPoint(index);
    setClickedGeometry(null);
  }, [clickedPointId, pointsTable, setClickedPoint, setClickedGeometry]);

  useEffect(() => {
    if (!mapView || mapView.destroyed) return;
    const point = clickedGeometry === null ? pointsTable[clickedPoint] : undefined;
    const geometry = geometriesTable?.find((item) => item.id === clickedGeometry);
    const graphic = point ? new Graphic({
      geometry: new Point({ longitude: point.longitude, latitude: point.latitude }),
      symbol: { type: "simple-marker", color: [0, 110, 255, 0.9], size: 15,
        outline: { color: [255, 255, 255, 1], width: 2 } },
    }) : geometry ? createGeometryGraphic(geometry, {
      symbolOptions: { fillColor: [0, 110, 255, 0.2], outlineColor: [0, 110, 255, 1],
        lineColor: [0, 110, 255, 1], outlineWidth: 3, lineWidth: 4 },
    }) : null;
    if (!graphic) return;
    mapView.graphics.add(graphic);
    return () => { if (!mapView.destroyed) mapView.graphics.remove(graphic); };
  }, [mapView, clickedPoint, clickedGeometry, pointsTable, geometriesTable]);
}
