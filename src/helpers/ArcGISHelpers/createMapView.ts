import Map from "@arcgis/core/Map";
import { RefObject } from "react";
import { createNetherlandsMapBounds } from "./netherlandsMapBounds";
import {
  addAndOrderMapGraphicsLayers,
  createMapGraphicsLayers,
} from "./mapGraphicsLayers";
import { createConfiguredMapView } from "./mapViewConfiguration";
import { labelZoomButtonsIn } from "./mapZoomLabels";
import { createBasemapsCatalog } from "Components/HomePage/Body/Left/Common/KaartLegend/basemapsListHelpers";
import { useSelectedBasemapState } from "hooks/kaartlagen/useBasemapStore";
import type { BasemapsType } from "Types";

export default function createMapView(mapDiv: RefObject<HTMLDivElement>) {
  const bounds = createNetherlandsMapBounds();
  const selected = useSelectedBasemapState.getState();
  const catalog = createBasemapsCatalog();
  const key = selected.basemap as BasemapsType;
  const map = new Map({ basemap: catalog[key] ?? "topo-vector" });
  const mapView = createConfiguredMapView({
    container: mapDiv.current,
    map,
    extent: bounds.extent,
    polygon: bounds.polygon,
  });
  const layers = createMapGraphicsLayers();
  addAndOrderMapGraphicsLayers({ map, layers });
  void mapView.when(() => {
    const root = mapView.container;
    labelZoomButtonsIn(root instanceof HTMLElement ? root : null);
  }).catch(() => {});
  if (!selected.ondergrond) {
    void map.basemap?.load().then(() => {
      map.basemap?.baseLayers.forEach((layer) => { layer.visible = false; });
    }).catch(() => {});
  }

  return {
    map,
    mapView,
    ...layers,
  };
}
