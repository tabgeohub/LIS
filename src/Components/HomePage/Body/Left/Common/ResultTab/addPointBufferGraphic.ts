import Graphic from "@arcgis/core/Graphic";
import Circle from "@arcgis/core/geometry/Circle";
import { BLUE_BUFFER_SYMBOL } from "@helpers/ArcGISHelpers/bufferPointsOnLayerCore";
import type { BufferUnitOptionValue } from "../bufferOptions/bufferUnitOptions";
import { bufferCenterPoint } from "./bufferCenterPoint";

type BufferPoint = {
  id: number;
  latitude: number;
  longitude: number;
};

export function addPointBufferGraphic(input: {
  graphicsLayer: __esri.GraphicsLayer;
  point: BufferPoint;
  distance: number;
  unit: BufferUnitOptionValue;
  spatialReference?: __esri.SpatialReference;
}) {
  const circle = new Circle({
    center: bufferCenterPoint(input.point, input.spatialReference),
    radius: input.distance,
    radiusUnit: input.unit,
    numberOfPoints: 64,
    spatialReference: input.spatialReference,
  });
  input.graphicsLayer.add(
    new Graphic({
      geometry: circle,
      symbol: BLUE_BUFFER_SYMBOL,
      attributes: { id: input.point.id },
    })
  );
}
