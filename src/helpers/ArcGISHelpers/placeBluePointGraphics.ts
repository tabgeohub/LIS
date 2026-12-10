import {
  createPointGraphics,
  type PointData,
} from "./createPointGraphic";
import {
  LIS_MARKER_BLUE,
  LIS_MARKER_OUTLINE,
  LIS_MARKER_OUTLINE_WIDTH,
  LIS_MARKER_SIZE,
} from "./presentationSymbology";

const BLUE_POINT_SYMBOL = {
  color: LIS_MARKER_BLUE,
  size: LIS_MARKER_SIZE,
  style: "circle" as const,
  outlineColor: LIS_MARKER_OUTLINE,
  outlineWidth: LIS_MARKER_OUTLINE_WIDTH,
};

export function placeBluePointGraphics(input: {
  points: PointData[];
  mapView: __esri.MapView | null;
  pointsGraphicsLayer: __esri.GraphicsLayer | null;
}): __esri.Graphic[] {
  if (!input.points.length) return [];

  const graphics = createPointGraphics(input.points, {
    symbolOptions: BLUE_POINT_SYMBOL,
    transformCoordinates: true,
  });
  if (!graphics.length) return [];

  if (input.pointsGraphicsLayer) {
    input.pointsGraphicsLayer.addMany(graphics);
    return [];
  }

  if (input.mapView) {
    input.mapView.graphics.addMany(graphics);
    return graphics;
  }

  return [];
}
