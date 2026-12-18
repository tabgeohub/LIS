/* eslint-disable react-hooks/exhaustive-deps */
import { RefObject, useRef, useEffect } from "react";
import { useAuth } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { useArcGISAuth } from "Components/Common/ArcGISAuthProvider";
import { initializeMapState } from "./initializeMapState";

export function useMapInitialization(mapDiv: RefObject<HTMLDivElement>) {
  const activated = useRef(false);
  const { user } = useAuth();
  const { status } = useArcGISAuth();
  if (status === "ready") activated.current = true;
  if (status === "signedOut" || status === "expired" || status === "noRole") activated.current = false;
  const enabled = activated.current && Boolean(user.user_id) && Boolean(user.role);

  useEffect(() => {
    if (!mapDiv.current || !enabled) return;
    const resources = initializeMapState(mapDiv);
    return () => {
      if (useMapViewState.getState().mapView === resources.mapView) {
        useMapViewState.setState({
          map: null, mapView: null, searchWidget: null,
          graphicsLayer: null, graphicsLayerHover: null, pointsGraphicsLayer: null,
          yellowGraphicsLayer: null, yellowGeometriesGraphicsLayer: null,
          redGraphicsLayer: null, selectedPointGraphicsLayer: null, geometriesGraphicsLayer: null,
        });
      }
      resources.mapView.destroy();
    };
  }, [mapDiv, user.user_id, enabled]);
}
