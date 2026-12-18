import { useTabState } from "hooks/zustand/ui";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { useMapViewState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { useResetPointFilters } from "hooks/features/useResetPointFilters";
import { handleTabHeaderClose } from "./handleTabHeaderClose";
import { resolveTabHeaderText } from "./resolveTabHeaderText";
import { canLeaveViewPlan } from "Components/Voorbereiding/ViewPlan/useViewPlanLeaveGuard";
import { useOpenTable } from "hooks/zustand/ui";

export function useTabHeaderModel() {
  const { selectedTab, setSelectedTab } = useTabState();
  const { graphicsLayerHover, graphicsLayer, yellowGraphicsLayer } =
    useMapViewState();
  const { setSelectedIndex, setSelectedPlan, setStep } = useViewPlanState();
  const { setOpenTable, setPointsTable, setGeometriesTable } = useOpenTable();
  const { resetFeatures } = useResetFeatures();
  const { resetPointFilters } = useResetPointFilters();
  const content = useContent();
  const { selectedBottomTab } = useSelectedBottomTabState();

  return {
    visible:
      selectedTab !== "none" &&
      selectedBottomTab !== "result" &&
      selectedBottomTab !== "searched" &&
      // These views render their own shell header + close/help.
      selectedBottomTab !== "addToPlan" &&
      selectedBottomTab !== "viewSelectedPointDetails",
    title: resolveTabHeaderText(selectedTab, content),
    onClose: () => {
      if (selectedTab === "viewPlan" && !canLeaveViewPlan()) return;
      if (selectedTab === "viewPlan") {
        setOpenTable(false);
        setPointsTable([]);
        setGeometriesTable([]);
        setSelectedPlan(null);
        setStep(1);
      }
      handleTabHeaderClose({
        selectedTab,
        setSelectedTab,
        setSelectedIndex,
        resetFeatures,
        resetPointFilters,
        graphicsLayer,
        graphicsLayerHover,
        yellowGraphicsLayer,
      });
    },
  };
}
