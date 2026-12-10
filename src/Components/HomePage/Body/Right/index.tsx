import SelectedPlansPointsList from "./SelectedPlansPointsList";
import { useTabState } from "hooks/zustand/ui";
import { useTimesliderState } from "hooks/zustand/ui";
import ResizableSidebarPanel from "Components/HomePage/Body/Common/ResizableSidebarPanel";
import { rightPanelShellClass } from "../Left/Common/leftPanelStyles";

export default function Right({
  bodyStyle,
}: {
  bodyStyle: React.CSSProperties;
}) {
  const { selectedTab } = useTabState();
  const { selectedPlanIds } = useTimesliderState();
  const showPanel =
    selectedTab === "timeslider" && selectedPlanIds.length > 0;

  return (
    <ResizableSidebarPanel
      visible={showPanel}
      bodyStyle={bodyStyle}
      wrapperClassName="relative flex-shrink-0"
      panelClassName={rightPanelShellClass}
      handleSide="left"
      initialWidthRatio={0.28}
    >
      <SelectedPlansPointsList />
    </ResizableSidebarPanel>
  );
}
