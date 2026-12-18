import BottomTabs from "../BottomTabs";
import { useOpeSideBarState } from "hooks/zustand/ui";
import ResizableSidebarPanel from "Components/HomePage/Body/Common/ResizableSidebarPanel";
import {
  leftPanelFooterClass,
  leftPanelShellClass,
} from "../leftPanelStyles";

export default function Layout({
  children,
  bodyStyle,
}: {
  children: React.ReactNode;
  bodyStyle: React.CSSProperties;
}) {
  const { openSideBar } = useOpeSideBarState();

  return (
    <ResizableSidebarPanel
      visible={openSideBar}
      bodyStyle={bodyStyle}
      wrapperClassName="relative flex min-h-0 flex-col"
      panelClassName={leftPanelShellClass}
      handleSide="right"
      initialWidthRatio={0.3}
      footer={
        <div className={leftPanelFooterClass}>
          <BottomTabs />
        </div>
      }
    >
      {children}
    </ResizableSidebarPanel>
  );
}
