import { ReactNode, useState } from "react";
import { EnrichedPointType } from "Types";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useResultTabStarredPointActions } from "Components/HomePage/hooks/resultTab/useResultTabStarredPointActions";
import { useResultTabTableView } from "Components/HomePage/hooks/resultTab/useResultTabTableView";
import { useResultTabMoreMenu } from "Components/HomePage/hooks/resultTab/useResultTabMoreMenu";
import {
  hidePointFromTable,
  useCanHideFromPointsTable,
} from "Components/HomePage/hooks/results/hidePointFromTable";
import ResultTabClickedPointPopup from "./ResultTabClickedPointPopup";
import ResultTabPointRow from "./ResultTabPointRow";
import ResultTabPointsFooter from "./ResultTabPointsFooter";
import ResultTabPointsHeader from "./ResultTabPointsHeader";
import {
  resultTabEmptyClass,
  resultTabListClass,
  resultTabListFrameClass,
  resultTabShellClass,
} from "./resultTabChrome";

type ResultTabPointsListFrameProps = {
  clickedPoint: EnrichedPointType | undefined;
  setClickedPoint: (point: EnrichedPointType | undefined) => void;
  setFase: (value: string) => void;
  summaryText: string;
  pageInfoText: string;
  layout?: "stacked";
  renderRowFooter?: (point: EnrichedPointType) => ReactNode;
  filteredEmpty?: boolean;
};

export default function ResultTabPointsListFrame({
  clickedPoint,
  setClickedPoint,
  setFase,
  summaryText,
  pageInfoText,
  filteredEmpty = false,
}: ResultTabPointsListFrameProps) {
  const [openListPointDiv, setOpenListPointDiv] = useState(false);
  const { pointsTable } = useOpenTable();
  const tableView = useResultTabTableView();
  const actions = useResultTabStarredPointActions();
  const { activePoint, position, popupRef, openMoreMenu, dismissPopup } =
    useResultTabMoreMenu({
      activePoint: clickedPoint,
      setActivePoint: setClickedPoint,
    });
  const canHidePoints = useCanHideFromPointsTable();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { setClickedPoint: setBottomClickedPoint } = usePopUpState();
  const content = useContent();

  const openBottomTab = (tab: string, point: EnrichedPointType) => {
    setSelectedBottomTab(tab);
    setOpenSideBar(true);
    setBottomClickedPoint(point);
  };

  const removeFromResults = (point: EnrichedPointType) => {
    hidePointFromTable(point.id);
    actions.setStarredPoints(
      actions.starredPoints.filter((item) => item.id !== point.id)
    );
    dismissPopup();
  };

  const emptyCopy = filteredEmpty
    ? content.bottomSection.pagination.noFilteredResults
    : content.bottomSection.pagination.noResults;

  return (
    <div className={resultTabShellClass}>
      <ResultTabPointsHeader
        count={pointsTable.length}
        onBack={tableView}
        openListPointDiv={openListPointDiv}
        setOpenListPointDiv={setOpenListPointDiv}
        setFase={setFase}
        starredPoints={actions.starredPoints}
        setStarredPoints={actions.setStarredPoints}
      />

      <div className={resultTabListFrameClass}>
        <div className={resultTabListClass}>
          {pointsTable.length === 0 ? (
            <p className={resultTabEmptyClass} role="status">
              {emptyCopy}
            </p>
          ) : (
            pointsTable.map((point) => (
              <ResultTabPointRow
                key={point.id}
                point={point}
                isStarred={actions.starredPoints.some((item) => item.id === point.id)}
                onMouseEnter={() => actions.hoverPoint(point)}
                onMouseLeave={actions.clearHover}
                onRowClick={() => actions.goToPoint(point)}
                onToggleStar={(event) => {
                  event.stopPropagation();
                  actions.toggleStarPoint(point);
                }}
                onOpenDetails={() => {
                  setFase("details");
                  setClickedPoint(point);
                }}
                onOpenMoreMenu={(event) => openMoreMenu(point, event)}
                onEdit={() => openBottomTab("editSelectedPoint", point)}
                onDelete={() => openBottomTab("deletePoint", point)}
                onViewPlans={() => openBottomTab("viewPlans", point)}
                onAddToPlan={() => openBottomTab("addToPlan", point)}
              />
            ))
          )}

          {activePoint && position && (
            <ResultTabClickedPointPopup
              clickedPoint={activePoint}
              position={position}
              popupRef={popupRef}
              onRemoveFromResults={canHidePoints ? removeFromResults : undefined}
            />
          )}
        </div>

        <ResultTabPointsFooter
          total={pointsTable.length}
          summaryText={summaryText}
          pageInfoText={pageInfoText}
        />
      </div>
    </div>
  );
}
