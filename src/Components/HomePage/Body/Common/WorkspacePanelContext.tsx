import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useOpeSideBarState, useTabState, useTimesliderState } from "hooks/zustand/ui";
import { resolveWorkspacePanelWidths, workspaceMapReserve, workspacePanelsNeedSwitch, type PanelWidths } from "./workspacePanelLayout";

type Value = {
  widths: PanelWidths;
  setWidth: (side: "left" | "right", width: number) => void;
  workspaceWidth: number;
  rightAvailable: boolean;
  rightVisible: boolean;
  setRightVisible: (visible: boolean) => void;
  needsSwitch: boolean;
};
const DEFAULT_LEFT_WIDTH = 480;
const DEFAULT_RIGHT_WIDTH = 360;

const Context = createContext<Value>({ widths: { left: DEFAULT_LEFT_WIDTH, right: DEFAULT_RIGHT_WIDTH }, setWidth: () => {}, workspaceWidth: 1200, rightAvailable: false, rightVisible: true, setRightVisible: () => {}, needsSwitch: false });
export const useWorkspacePanels = () => useContext(Context);

export function WorkspacePanels({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [workspaceWidth, setWorkspaceWidth] = useState(() => typeof window === "undefined" ? 1200 : window.innerWidth);
  const [desired, setDesired] = useState<PanelWidths>({ left: DEFAULT_LEFT_WIDTH, right: DEFAULT_RIGHT_WIDTH });
  const [rightVisible, setRightVisibleState] = useState(true);
  const leftOpen = useOpeSideBarState((state) => state.openSideBar);
  const selectedTab = useTabState((state) => state.selectedTab);
  const selectedPlanIds = useTimesliderState((state) => state.selectedPlanIds);
  const rightAvailable = selectedTab === "timeslider" && selectedPlanIds.length > 0;
  const rightOpen = rightAvailable && rightVisible;
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => { if (element.clientWidth > 0) setWorkspaceWidth(element.clientWidth); };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const widths = resolveWorkspacePanelWidths({ width: workspaceWidth, desired, leftOpen, rightOpen });
  const needsSwitch = workspacePanelsNeedSwitch({ width: workspaceWidth, leftOpen, rightOpen });
  const setRightVisible = (visible: boolean) => {
    if (!visible && leftOpen) setDesired((old) => ({ ...old, left: widths.left }));
    setRightVisibleState(visible);
  };
  const setWidth = (side: "left" | "right", width: number) => {
    const other = side === "left" ? widths.right : widths.left;
    const maximum = Math.max(0, workspaceWidth - workspaceMapReserve(workspaceWidth) - other);
    const minimum = Math.min(180, maximum);
    setDesired((old) => ({ ...old, [side]: Math.max(minimum, Math.min(maximum, width)) }));
  };
  return (
    <Context.Provider value={{ widths, setWidth, workspaceWidth, rightAvailable, rightVisible, setRightVisible, needsSwitch }}>
      <div ref={ref} className="relative flex h-full min-w-0 overflow-hidden">{children}</div>
    </Context.Provider>
  );
}
