import { useEffect } from "react";
import { Geometry } from "hooks/features";
import useGeometryClick from "hooks/hover-click/useGeometryClick";
import { getHerhalenFilterFromGeometries } from "./geometryHerhalen";
import { selectGeometryFromMapClick } from "./selectGeometryFromMapClick";

export function useGeometryListMapClick(input: {
  mapView: __esri.MapView | null;
  redGraphicsLayer: __esri.GraphicsLayer | null;
  geometries: Geometry[];
  selectedGeometries: number[];
  setSelectedGeometries: (value: number[]) => void;
  onMapMiss?: (event: __esri.ViewClickEvent) => void;
}) {
  useEffect(() => {
    if (!input.mapView || !input.redGraphicsLayer) return;

    const handle = input.mapView.on("click", async (event) => {
      await selectGeometryFromMapClick({
        mapView: input.mapView!,
        event,
        geometries: input.geometries,
        selectedGeometries: input.selectedGeometries,
        setSelectedGeometries: input.setSelectedGeometries,
        onMapMiss: input.onMapMiss,
      });
    });

    return () => handle.remove();
  }, [
    input.selectedGeometries,
    input.geometries,
    input.mapView,
    input.redGraphicsLayer,
    input.setSelectedGeometries,
    input.onMapMiss,
  ]);
}

export function useGeometryListInteractions(input: {
  geometries: Geometry[];
  dbGeometries: Geometry[];
  selectedGeometries: number[];
  setSelectedGeometries: (value: number[]) => void;
  onMapMiss?: (event: __esri.ViewClickEvent) => void;
  mapView: __esri.MapView | null;
  redGraphicsLayer: __esri.GraphicsLayer | null;
}) {
  const safeSelectedGeometries = Array.isArray(input.selectedGeometries)
    ? input.selectedGeometries
    : [];

  useGeometryClick({
    selectedGeometryIds: safeSelectedGeometries,
    allGeometries: input.dbGeometries,
    herhalenFilter: getHerhalenFilterFromGeometries(input.geometries),
  });

  useGeometryListMapClick({
    mapView: input.mapView,
    redGraphicsLayer: input.redGraphicsLayer,
    geometries: input.geometries,
    selectedGeometries: safeSelectedGeometries,
    setSelectedGeometries: input.setSelectedGeometries,
    onMapMiss: input.onMapMiss,
  });

  return safeSelectedGeometries;
}
