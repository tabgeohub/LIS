import { useOpenTable } from "hooks/zustand/ui";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";

export function useCloseBottomTable() {
  const { setOpenTable, setPointsTable } = useOpenTable();
  const { setSelectedIndex } = useViewPlanState();
  return () => {
    setOpenTable(false);
    setPointsTable([]);
    setSelectedIndex(0);
  };
}
