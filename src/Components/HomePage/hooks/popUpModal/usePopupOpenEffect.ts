import { useOpeSideBarState } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import useLogAction from "hooks/useLogAction";
import { useEffect } from "react";
import { openPopupForClickedPoint } from "./popupSelection";
import { usePopupBlockedGuard } from "./usePopupBlockedGuard";

export function usePopupOpenEffect(setOpenModal: (open: boolean) => void) {
  const logAction = useLogAction();
  const { selectedPointGraphicsLayer } = useMapViewState();
  const { clickedPointId, setClickedPoint } = usePopUpState();
  const { selectedBottomTab, setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { selectedTab, setSelectedTab } = useTabState();
  const { points } = usePointsStore();
  const clearIfBlocked = usePopupBlockedGuard();

  useEffect(() => {
    if (!selectedPointGraphicsLayer || !clickedPointId) return;
    if (clearIfBlocked()) return;

    const result = openPopupForClickedPoint({
      clickedPointId,
      points,
      selectedTab,
      selectedBottomTab,
      selectedPointGraphicsLayer,
      setClickedPoint,
      setOpenModal,
      setSelectedBottomTab,
      setSelectedTab,
      setOpenSideBar,
      logAction,
    });

    if (result?.blocked) {
      clearIfBlocked();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clickedPointId, points, selectedTab, selectedBottomTab]);
}
