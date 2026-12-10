import Graphic from "@arcgis/core/Graphic";
import Point from "@arcgis/core/geometry/Point";
import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol";
import type { EnrichedPointType } from "Types";
import {
  LIS_MARKER_BLUE,
  LIS_MARKER_OUTLINE,
  LIS_MARKER_OUTLINE_WIDTH,
  LIS_MARKER_SIZE,
} from "@helpers/ArcGISHelpers/presentationSymbology";

const BLUE_POINT_SYMBOL = new SimpleMarkerSymbol({
  color: LIS_MARKER_BLUE,
  size: LIS_MARKER_SIZE,
  style: "circle",
  outline: { color: LIS_MARKER_OUTLINE, width: LIS_MARKER_OUTLINE_WIDTH },
});

export function buildPointMapGraphics(points: EnrichedPointType[]) {
  return points.map(
    (point) =>
      new Graphic({
        geometry: new Point({ x: point.longitude, y: point.latitude }),
        symbol: BLUE_POINT_SYMBOL,
        attributes: point,
      })
  );
}
