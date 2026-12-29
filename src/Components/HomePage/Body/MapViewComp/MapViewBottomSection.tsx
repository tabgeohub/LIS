import Bottom from "../Bottom";
import type { useMapViewCompModel } from "./useMapViewCompModel";

type Model = ReturnType<typeof useMapViewCompModel>;

export function MapViewBottomSection(model: Model) {
  if (!model.openTable) return null;
  const { panel } = model;
  return (
    <div
      ref={panel.bottomContainerRef}
      id="lis-bottom-panel"
      className="relative flex w-full min-w-0 shrink-0 flex-col overflow-visible border-t border-border bg-white"
      style={{ height: panel.tableHeight }}
    >
      <Bottom
        vluchtnummer={model.vluchtnummer}
        containerHeight={panel.bottomDimensions.height}
        containerWidth={panel.bottomDimensions.width}
      />
    </div>
  );
}
