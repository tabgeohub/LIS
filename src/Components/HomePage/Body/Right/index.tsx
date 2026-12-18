import SelectedPlansPointsList from "./SelectedPlansPointsList";
import { useTabState } from "hooks/zustand/ui";
import { useTimesliderState } from "hooks/zustand/ui";
import ResizableSidebarPanel from "Components/HomePage/Body/Common/ResizableSidebarPanel";
import { rightPanelShellClass } from "../Left/Common/leftPanelStyles";
import { useWorkspacePanels } from "../Common/WorkspacePanelContext";

export default function Right({
  bodyStyle,
}: {
  bodyStyle: React.CSSProperties;
}) {
  const { selectedTab } = useTabState();
  const { selectedPlanIds } = useTimesliderState();
  const { rightVisible } = useWorkspacePanels();
  const showPanel =
    selectedTab === "timeslider" && selectedPlanIds.length > 0;

  return (
    <ResizableSidebarPanel
      visible={showPanel && rightVisible}
      bodyStyle={bodyStyle}
      wrapperClassName="relative flex min-h-0 flex-col"
      panelClassName={rightPanelShellClass}
      handleSide="left"
      initialWidthRatio={0.28}
    >
      <SelectedPlansPointsList />
    </ResizableSidebarPanel>
  );
}
