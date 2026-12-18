import { useMapViewState, useOpenTable, useTabState } from "hooks/zustand/ui";
import { useViewPlanState } from "./useViewPlanState";
import { confirmDiscardViewPlanChanges } from "./viewPlanChanges";

export function canLeaveViewPlan() {
  const state = useViewPlanState.getState();
  if (state.step < 2 || state.step === 5 || !state.selectedPlan) return true;
  const table = useOpenTable.getState();
  return confirmDiscardViewPlanChanges({
    plan: state.selectedPlan, fields: state,
    points: table.pointsTable, geometries: table.geometriesTable,
  });
}

/** Check before a ribbon action clears the current workspace. */
export function leaveViewPlanForNavigation() {
  if (useTabState.getState().selectedTab !== "viewPlan") return true;
  if (!canLeaveViewPlan()) return false;
  const table = useOpenTable.getState();
  table.setOpenTable(false);
  table.setPointsTable([]);
  table.setGeometriesTable([]);
  const state = useViewPlanState.getState();
  state.setSelectedPlan(null);
  state.setStep(1);
  const map = useMapViewState.getState();
  map.yellowGraphicsLayer?.removeAll();
  return true;
}
