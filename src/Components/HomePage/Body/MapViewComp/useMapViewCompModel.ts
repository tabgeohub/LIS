import { RefObject } from "react";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { useOpenAllTable } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { usePathPointState } from "hooks/zustand/ui";
import useFeatureLayerLabels from "hooks/hover-click/useFeatureLayerLabels";
import { useMapViewBottomPanel } from "./useMapViewBottomPanel";
import { useTabState } from "hooks/zustand/ui";

export type MapViewCompProps = {
  mapDiv: RefObject<HTMLDivElement>;
  vluchtnummer: string;
};

export function useMapViewCompModel(props: MapViewCompProps) {
  const { openSideBar, setOpenSideBar } = useOpeSideBarState();
  const { openTable } = useOpenTable();
  const { topMessage, setTopMessage } = useMapViewState();
  const { openAllTable } = useOpenAllTable();
  const { selectedPathPoint, setSelectedPathPoint } = usePathPointState();
  useFeatureLayerLabels();
  const { selectedTab } = useTabState();
  const panel = useMapViewBottomPanel({
    openTable, openAllTable, compactFraction: selectedTab === "viewPlan" ? 0.38 : undefined,
  });
  return {
    ...props,
    openSideBar,
    setOpenSideBar,
    openTable,
    topMessage,
    setTopMessage,
    selectedPathPoint,
    setSelectedPathPoint,
    panel,
  };
}
