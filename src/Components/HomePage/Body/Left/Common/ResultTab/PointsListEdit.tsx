import { useOpeSideBarState } from "hooks/zustand/ui";
import { usePopUpState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { EnrichedPointType } from "Types";
import { useContent } from "hooks/useContent";
import PanelActionButtons from "Components/Common/PanelActionButtons";
import { pointActionIcons } from "Components/Common/pointActionIcons";
import ResultTabPointsListFrame from "./ResultTabPointsListFrame";

export default function PointsListEdit({
  clickedPoint,
  setFase,
  setClickedPointDetails,
}: {
  clickedPoint: EnrichedPointType | undefined;
  setFase: (value: string) => void;
  setClickedPointDetails: (value: EnrichedPointType | undefined) => void;
}) {
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { setClickedPoint } = usePopUpState();
  const content = useContent();
  const editTabs = content.bottomSection.editPointTabs;

  const openBottomTab = (tab: string, point: EnrichedPointType) => {
    setSelectedBottomTab(tab);
    setOpenSideBar(true);
    setClickedPoint(point);
  };

  const renderRowFooter = (point: EnrichedPointType) => (
    <PanelActionButtons
      appearance="light"
      actions={[
        {
          label: editTabs.editPoint,
          variant: "secondary",
          iconPath: pointActionIcons.edit,
          onClick: () => openBottomTab("editSelectedPoint", point),
        },
        {
          label: editTabs.deletePoint,
          variant: "danger",
          iconPath: pointActionIcons.delete,
          onClick: () => openBottomTab("deletePoint", point),
        },
        {
          label: editTabs.viewObservations,
          variant: "secondary",
          iconPath: pointActionIcons.observations,
          onClick: () => openBottomTab("viewPlans", point),
        },
        {
          label: editTabs.addToPlan,
          variant: "primary",
          iconPath: pointActionIcons.addToPlan,
          onClick: () => openBottomTab("addToPlan", point),
        },
      ]}
    />
  );

  return (
    <ResultTabPointsListFrame
      clickedPoint={clickedPoint}
      setClickedPoint={setClickedPointDetails}
      setFase={setFase}
      summaryText={content.bottomSection.pagination.showingResults}
      pageInfoText={content.bottomSection.pagination.pageInfo}
      layout="stacked"
      renderRowFooter={renderRowFooter}
    />
  );
}
