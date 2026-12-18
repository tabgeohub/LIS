import { useEffect, useRef, useState } from "react";
import * as reactiveUtils from "@arcgis/core/core/reactiveUtils";
import { useAuth, useMapViewState } from "hooks/zustand/ui";
import { useSelectedBasemapState } from "hooks/kaartlagen/useBasemapStore";
import { createBasemapsCatalog } from "../Left/Common/KaartLegend/basemapsListHelpers";
import type { BasemapsType } from "Types";
import { resolveMapHealth, type MapHealth } from "./mapHealthState";
import { isRecoverableOperationalLayer, recoverOperationalLayers } from "@helpers/ArcGISHelpers/operationalLayerRecovery";
import { getFeatureSessionGeneration } from "hooks/features/sessionGeneration";

function isVisible(layer: __esri.Layer): boolean {
  if (!layer.visible) return false;
  let parent = layer.parent;
  while (parent && "type" in parent && parent.type === "group") {
    if (!parent.visible) return false;
    parent = parent.parent;
  }
  return true;
}

function isOperational(map: __esri.Map, layer: __esri.Layer): boolean {
  let parent = layer.parent;
  while (parent && "type" in parent && parent.type === "group") parent = parent.parent;
  return parent === map;
}

export function useMapHealth() {
  const mapView = useMapViewState((state) => state.mapView);
  const ondergrond = useSelectedBasemapState((state) => state.ondergrond);
  const selected = useSelectedBasemapState((state) => state.basemap);
  const [health, setHealth] = useState<MapHealth>("loading");
  const [attempt, setAttempt] = useState(0);
  const [failedLayers, setFailedLayers] = useState<__esri.Layer[]>([]);
  const failedLayerViews = useRef(new Set<__esri.Layer>());

  useEffect(() => () => failedLayerViews.current.clear(), [mapView]);

  useEffect(() => {
    if (!mapView?.map) { setHealth("loading"); setFailedLayers([]); return; }
    let alive = true;
    let failedBase = false;
    let timedOut = false;
    const map = mapView.map;
    const baseline = map.basemap;
    const update = () => {
      if (!alive) return;
      const baseLayers = map.basemap?.baseLayers.toArray() ?? [];
      const failed = map.allLayers.toArray().filter((layer) =>
        isOperational(map, layer) && isVisible(layer) && (layer.loadStatus === "failed" || failedLayerViews.current.has(layer))
      );
      setFailedLayers((previous) => previous.length === failed.length && previous.every((layer, index) => layer === failed[index]) ? previous : failed);
      setHealth(resolveMapHealth({
        fatal: Boolean(mapView.fatalError), showBasemap: ondergrond, basemapStatus: map.basemap?.loadStatus,
        baseStatuses: baseLayers.map((layer) => layer.loadStatus),
        baseViewFailed: failedBase && map.basemap === baseline,
        otherFailed: failed.length > 0,
        ready: mapView.ready, timedOut, suspended: mapView.suspended,
        width: mapView.width, height: mapView.height,
      }));
    };
    const watcher = reactiveUtils.watch(
      () => [mapView.ready, mapView.suspended, mapView.width, mapView.height, mapView.fatalError, map.basemap, map.basemap?.loadStatus,
        map.basemap?.baseLayers.map((layer) => layer.loadStatus).join(","),
        map.allLayers.map((layer) => `${layer.uid}:${isOperational(map, layer)}:${isVisible(layer)}:${layer.loadStatus}:${layer.title}`).join(",")],
      update, { initial: true }
    );
    const layerError = mapView.on("layerview-create-error", (event) => {
      if (map.basemap === baseline && map.basemap?.baseLayers.includes(event.layer)) {
        failedBase = true;
        update();
      } else if (isOperational(map, event.layer)) {
        failedLayerViews.current.add(event.layer);
        update();
      }
    });
    const layerCreated = mapView.on("layerview-create", (event) => {
      if (failedLayerViews.current.delete(event.layer)) update();
    });
    const timeout = window.setTimeout(() => { timedOut = true; update(); }, 30000);
    void mapView.when().catch(() => { if (alive) setHealth("viewFailed"); });
    return () => { alive = false; clearTimeout(timeout); watcher.remove(); layerError.remove(); layerCreated.remove(); };
  }, [mapView, ondergrond, selected, attempt]);

  async function retry() {
    if (!useAuth.getState().user.user_id || !mapView?.map || useMapViewState.getState().mapView !== mapView) return;
    if (health === "layersFailed") {
      const map = mapView.map;
      const session = getFeatureSessionGeneration();
      await recoverOperationalLayers({
        map,
        layers: failedLayers.filter(isRecoverableOperationalLayer),
        isCurrent: () => getFeatureSessionGeneration() === session && useMapViewState.getState().mapView === mapView && mapView.map === map,
      });
      return;
    } else if (mapView.fatalError) {
      mapView.tryFatalErrorRecovery();
    } else {
      const catalog = createBasemapsCatalog();
      const key = selected as BasemapsType;
      mapView.map.basemap = catalog[key] ?? "topo-vector";
      if (!ondergrond) {
        void mapView.map.basemap?.load().then(() => {
          mapView.map?.basemap?.baseLayers.forEach((layer) => { layer.visible = false; });
        }).catch(() => {});
      }
    }
    setAttempt((value) => value + 1);
  }
  return {
    health, retry,
    failedLayers: failedLayers.map((layer) => layer.title || "Naamloze kaartlaag"),
    canRetryLayers: failedLayers.some(isRecoverableOperationalLayer),
  };
}
