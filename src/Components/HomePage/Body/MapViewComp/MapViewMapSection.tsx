import MapComp from "./MapComp";
import { MapViewOverlays } from "./MapViewOverlays";
import type { useMapViewCompModel } from "./useMapViewCompModel";

type Model = ReturnType<typeof useMapViewCompModel>;

export function MapViewMapSection(model: Model) {
  const { panel, openTable } = model;
  return (
    <div
      data-map-section
      className="relative overflow-hidden bg-surface-sunken"
      style={{ height: panel.mapSectionHeight }}
    >
      <MapComp mapDiv={model.mapDiv} />
      <MapViewOverlays {...model} />
      {openTable && (
        <div
          onMouseDown={panel.onMouseDown}
          className="absolute bottom-0 left-0 right-0 z-10 h-2 cursor-ns-resize bg-gradient-to-b from-transparent to-border/80 transition-colors duration-theme hover:to-primary/40"
          title="Sleep om de hoogte van het paneel aan te passen"
          role="separator"
          aria-orientation="horizontal"
          aria-label="Sleep om de hoogte van het paneel aan te passen"
        />
      )}
    </div>
  );
}
