import { Geometry, useGeometriesStore } from "hooks/features";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import { useMapViewState } from "hooks/zustand/ui";
import { useGeometryListInteractions } from "./useGeometryListMapClick";
import { useGeometryListGraphics } from "./useGeometryListGraphics";

export function useGeometriesListBase(input: {
  selectedGeometries: number[];
  setSelectedGeometries: (value: number[]) => void;
  onMapMiss?: (event: __esri.ViewClickEvent) => void;
  geometries: Geometry[];
}) {
  const { mapView, redGraphicsLayer, geometriesGraphicsLayer } = useMapViewState();
  const { dbGeometries } = useGeometriesStore();
  const hover = useGeometryListHover();
  const safeSelectedGeometries = useGeometryListInteractions({
    geometries: input.geometries,
    dbGeometries,
    selectedGeometries: input.selectedGeometries,
    setSelectedGeometries: input.setSelectedGeometries,
    onMapMiss: input.onMapMiss,
    mapView,
    redGraphicsLayer,
  });
  useGeometryListGraphics({
    mapView,
    geometriesGraphicsLayer,
    geometries: input.geometries,
    selectedGeometryIds: safeSelectedGeometries,
  });
  return { hover, safeSelectedGeometries };
}
