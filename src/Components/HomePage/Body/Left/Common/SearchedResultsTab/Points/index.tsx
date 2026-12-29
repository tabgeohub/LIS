import { useMapViewState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useStarredAll } from "hooks/zustand/ui";
import usePointListMapActions from "hooks/hover-click/usePointListMapActions";
import { useState } from "react";
import { EnrichedPointType } from "Types";
import Header from "./Header";
import Navigation from "./Navigation";
import ClickedPointFunctions from "Components/HomePage/Body/Bottom/ClickedPointFunctions";
import { PointsListRow } from "./PointsListRow";
import RowActionsMenu from "../shared/RowActionsMenu";
import {
  usePointsOutlineEffect,
  usePointsStarAllEffect,
  usePointsSyncGraphicsEffect,
} from "./usePointsTableMapEffects";

export default function Points({
  clickedPoint,
  setFase,
  pointsData,
  setClickedPointDetails,
  onRemovePoint,
}: {
  clickedPoint: EnrichedPointType | undefined;
  setFase: (value: string) => void;
  pointsData: EnrichedPointType[];
  setClickedPointDetails: (value: EnrichedPointType | undefined) => void;
  onRemovePoint: (id: number) => void;
}) {
  const [starredPoints, setStarredPoints] = useState<EnrichedPointType[]>([]);
  const [menuTrigger, setMenuTrigger] = useState<HTMLElement>();
  const { starredAll } = useStarredAll();
  const { mapView, graphicsLayer, yellowGraphicsLayer } = useMapViewState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { setClickedPoint } = usePopUpState();
  const { hoverPoint, clearHover, goToPoint, toggleStarPoint } =
    usePointListMapActions({ starredPoints, setStarredPoints });

  usePointsOutlineEffect(pointsData, graphicsLayer);
  usePointsStarAllEffect({
    pointsData,
    starredPoints,
    setStarredPoints,
    starredAll,
    graphicsLayer,
  });
  usePointsSyncGraphicsEffect({
    pointsData,
    starredPoints,
    mapView,
    graphicsLayer,
    yellowGraphicsLayer,
  });

  const openBottom = (tab: string, point: EnrichedPointType) => {
    setSelectedBottomTab(tab as any);
    setOpenSideBar(true);
    setClickedPoint(point);
  };

  const removeFromResults = (point: EnrichedPointType) => {
    onRemovePoint(point.id);
    setStarredPoints((previous) =>
      previous.filter((item) => item.id !== point.id)
    );
    setMenuTrigger(undefined);
    setClickedPointDetails(undefined);
    clearHover();
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <Header
        pointsData={pointsData}
        setFase={setFase}
        setStarredPoints={setStarredPoints}
        starredPoints={starredPoints}
      />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto">
          {pointsData.map((point) => (
            <PointsListRow
              key={point.id}
              point={point}
              isStarred={starredPoints.some((p) => p.id === point.id)}
              onHover={() => hoverPoint(point)}
              onLeave={clearHover}
              onGoTo={() => goToPoint(point)}
              onToggleStar={(e) => {
                e.stopPropagation();
                toggleStarPoint(point);
              }}
              onOpenDetails={() => {
                setFase("details");
                setClickedPointDetails(point);
              }}
              onOpenMore={(e) => {
                setClickedPointDetails(point);
                const trigger = e.currentTarget;
                setMenuTrigger((open) => (open === trigger ? undefined : trigger));
              }}
              onEdit={() => openBottom("editSelectedPoint", point)}
              onDelete={() => openBottom("deletePoint", point)}
              onViewPlans={() => openBottom("viewPlans", point)}
              onAddToPlan={() => openBottom("addToPlan", point)}
            />
          ))}
          {clickedPoint && menuTrigger && (
            <RowActionsMenu
              key={clickedPoint.id}
              trigger={menuTrigger}
              onClose={() => setMenuTrigger(undefined)}
            >
              <ClickedPointFunctions
                clickedPoint={clickedPoint}
                chrome="search"
                onRemoveFromResults={removeFromResults}
              />
            </RowActionsMenu>
          )}
        </div>
        <Navigation pointsData={pointsData} />
      </div>
    </div>
  );
}
