import { useMapViewState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useStarredAll } from "hooks/zustand/ui";
import usePointListMapActions from "hooks/hover-click/usePointListMapActions";
import { useRef, useState } from "react";
import { EnrichedPointType } from "Types";
import Header from "./Header";
import Navigation from "./Navigation";
import ClickedPointFunctions from "Components/HomePage/Body/Bottom/ClickedPointFunctions";
import { PointsListRow } from "./PointsListRow";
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
  const popupRef = useRef<HTMLDivElement | null>(null);
  const [starredPoints, setStarredPoints] = useState<EnrichedPointType[]>([]);
  const [clickedPointPosition, setClickedPointPosition] = useState<{
    top: number;
    left: number;
  }>();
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
    setClickedPointPosition(undefined);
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
                const rect = e.currentTarget.getBoundingClientRect();
                setClickedPointPosition({
                  top: rect.bottom,
                  left: rect.left,
                });
              }}
              onEdit={() => openBottom("editSelectedPoint", point)}
              onDelete={() => openBottom("deletePoint", point)}
              onViewPlans={() => openBottom("viewPlans", point)}
              onAddToPlan={() => openBottom("addToPlan", point)}
            />
          ))}
          {clickedPoint && clickedPointPosition && (
            <div
              ref={popupRef}
              className="fixed z-50 max-h-[min(55vh,400px)] w-[min(360px,calc(100vw-16px))] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation thin-scrollbar"
              style={{
                top: Math.max(8, Math.min(clickedPointPosition.top, window.innerHeight - 180)),
                left: Math.max(8, Math.min(clickedPointPosition.left + 8, window.innerWidth - 368)),
              }}
            >
              <ClickedPointFunctions
                clickedPoint={clickedPoint}
                chrome="search"
                onRemoveFromResults={removeFromResults}
              />
            </div>
          )}
        </div>
        <Navigation pointsData={pointsData} />
      </div>
    </div>
  );
}
