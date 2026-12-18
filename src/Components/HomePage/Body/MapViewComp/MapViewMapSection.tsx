import MapComp from "./MapComp";
import { MapViewOverlays } from "./MapViewOverlays";
import type { useMapViewCompModel } from "./useMapViewCompModel";
import { useCloseBottomTable } from "../Bottom/useCloseBottomTable";

type Model = ReturnType<typeof useMapViewCompModel>;

export function MapViewMapSection(model: Model) {
  const { panel, openTable } = model;
  const closeTable = useCloseBottomTable();
  return (
    <div
      data-map-section
      className="relative min-h-0 flex-1 overflow-hidden bg-surface-sunken"
    >
      <MapComp mapDiv={model.mapDiv} />
      <MapViewOverlays {...model} />
      {openTable && panel.layout && panel.layout.workspaceHeight < 120 && (
        <button
          type="button"
          aria-label="Tabel sluiten"
          title="Tabel sluiten"
          onClick={closeTable}
          className="absolute right-16 top-1 z-20 flex h-7 w-7 items-center justify-center rounded border border-border bg-white text-lg text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          ×
        </button>
      )}
      {openTable && (
        <div
          onPointerDown={panel.onPointerDown}
          onKeyDown={panel.onSeparatorKeyDown}
          className="absolute bottom-0 left-0 right-0 z-10 h-2 touch-none cursor-ns-resize bg-gradient-to-b from-transparent to-border/80 transition-colors duration-theme hover:to-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
          title="Sleep om de hoogte van het paneel aan te passen"
          role="separator"
          tabIndex={0}
          aria-orientation="horizontal"
          aria-label="Hoogte van de tabel aanpassen"
          aria-controls="lis-bottom-panel"
          aria-valuemin={panel.layout ? Math.round(panel.layout.minTableHeight) : undefined}
          aria-valuemax={panel.layout ? Math.round(panel.layout.maxTableHeight) : undefined}
          aria-valuenow={panel.layout ? Math.round(panel.layout.tableHeight) : undefined}
          aria-valuetext={panel.layout ? `${Math.round(panel.layout.tableHeight)} pixels hoog` : undefined}
        />
      )}
    </div>
  );
}
