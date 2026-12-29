import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { usePointsStore } from "hooks/features/usePointsStore";
import { useMapViewState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui/showTable";
import type { FlightPlanType } from "Types";

/** Saving an open flight plan writes the points in this table as its members. */
export function isPointsTablePlanMembership(viewPlan: {
  selectedPlan: FlightPlanType | null;
  step: number;
}): boolean {
  return viewPlan.selectedPlan !== null && viewPlan.step >= 2;
}

/** Takes the point's marker, highlight and star off the map. `dbPoints` keeps the point for the next reset. */
export function hidePointFromMap(id: number): void {
  const { points, setPoints } = usePointsStore.getState();
  setPoints(points.filter((point) => point.id !== id));

  const { graphicsLayer, yellowGraphicsLayer } = useMapViewState.getState();
  [graphicsLayer, yellowGraphicsLayer].forEach((layer) => {
    if (!layer) return;
    // Plan outlines share these layers and can have the same id.
    layer.graphics.removeMany(
      layer.graphics.filter(
        (graphic) =>
          graphic.attributes?.id === id && graphic.geometry?.type === "point"
      )
    );
  });
}

/** Hides a point from the results table and map without deleting it. */
export function hidePointFromTable(id: number): void {
  if (isPointsTablePlanMembership(useViewPlanState.getState())) return;
  const { pointsTable, setPointsTable } = useOpenTable.getState();
  setPointsTable(pointsTable.filter((point) => point.id !== id));
  hidePointFromMap(id);
}

export function useCanHideFromPointsTable(): boolean {
  return useViewPlanState((state) => !isPointsTablePlanMembership(state));
}
