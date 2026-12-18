import { useOpeSideBarState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { useAuth } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useResetPointFilters } from "hooks/features/useResetPointFilters";
import RibbonGroup from "./RibbonGroup";
import RibbonToolBtn from "./RibbonToolBtn";
import { compactRibbonLabel } from "./ribbonCompactLabels";
import { leaveViewPlanForNavigation } from "Components/Voorbereiding/ViewPlan/useViewPlanLeaveGuard";

export default function FilterTabs() {
  const { selectedTab, setSelectedTab } = useTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { user } = useAuth();
  const { resetPointFilters } = useResetPointFilters();
  const content = useContent();

  const loggedOut = user.user_id === 0;

  return (
    <RibbonGroup
      label={content.layout.filterSection.filterText}
      trail
      className="self-stretch"
    >
      <RibbonToolBtn
        persistent
        item={{
          id: "aandachtspuntenFilteren",
          label: content.layout.filterSection.filterBtnTab,
          compactLabel: compactRibbonLabel("aandachtspuntenFilteren"),
          disabled: loggedOut,
        }}
        selected={selectedTab === "aandachtspuntenFilteren"}
        onClick={() => {
          if (!leaveViewPlanForNavigation()) return;
          setSelectedTab("aandachtspuntenFilteren");
          setOpenSideBar(true);
        }}
      />

      <RibbonToolBtn
        persistent={false}
        item={{
          id: "herstelFilter",
          label: content.layout.filterSection.resetBtnTab,
        }}
        selected={false}
        onClick={resetPointFilters}
      />
    </RibbonGroup>
  );
}
