import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import MapView from "@arcgis/core/views/MapView";
import {
  addPathLayerBelowPoints,
  buildPathFeatureLayer,
} from "./buildPathFeatureLayer";
import { registerOperationalLayer, resolveOperationalLayer } from "@helpers/ArcGISHelpers/operationalLayerRecovery";

export function clearPathFeatureLayer(input: {
  mapView: MapView | null | undefined;
  featureLayer: FeatureLayer | null;
}) {
  if (input.featureLayer && input.mapView?.map) {
    const currentLayer = resolveOperationalLayer(input.featureLayer);
    if (input.mapView.map.layers.includes(currentLayer)) {
      input.mapView.map.remove(currentLayer);
    }
  }
}

export function attachSelectedPlanPathLayer(input: {
  mapView: MapView;
  selectedPlan: { path?: unknown };
  planPath: any[];
  pointsGraphicsLayer: __esri.GraphicsLayer | null | undefined;
  featureLayerRef: { current: FeatureLayer | null };
  setLoadingPath: (value: boolean) => void;
}): () => void {
  input.setLoadingPath(true);
  const pathLayer = buildPathFeatureLayer({
    selectedPlan: input.selectedPlan as any,
    planPath: input.planPath,
  });
  const map = input.mapView.map!;
  registerOperationalLayer(pathLayer, () => buildPathFeatureLayer({
    selectedPlan: input.selectedPlan as any,
    planPath: input.planPath,
  }));
  input.featureLayerRef.current = pathLayer;
  addPathLayerBelowPoints({
    mapView: input.mapView,
    pathLayer,
    pointsGraphicsLayer: input.pointsGraphicsLayer,
  });
  return () => {
    const currentLayer = resolveOperationalLayer(pathLayer);
    if (map.layers.includes(currentLayer)) map.remove(currentLayer);
    input.featureLayerRef.current = null;
    input.setLoadingPath(false);
  };
}
