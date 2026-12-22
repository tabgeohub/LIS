import { useMapViewState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import {
  MdOutlineViewList,
  MdOutlineZoomIn,
  MdOutlineZoomInMap,
  MdDelete,
} from "react-icons/md";
import { FlightPlanType } from "Types";
import {
  panMapToFlightPlan,
  zoomMapToFlightPlan,
} from "@helpers/ArcGISHelpers/flightPlanMapActions";
import SearchedResultsActionsMenu from "../../shared/SearchedResultsActionsMenu";

export default function DropDown({
  flightPlan,
  onRemove,
}: {
  flightPlan: FlightPlanType;
  onRemove: () => void;
}) {
  const { setOpenTable, setView, setFlightPlanData } = useOpenTable();
  const { mapView } = useMapViewState();

  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();

  const tableView = () => {
    setOpenTable(true);
    setView("flightPlans");
    setSelectedBottomTab("topTabs");
    setFlightPlanData(flightPlan);
    setOpenSideBar(false);
  };

  const zoomToPoint = () => zoomMapToFlightPlan({ mapView, flightPlan });
  const goToPoint = () => panMapToFlightPlan({ mapView, flightPlan });

  const content = useContent();

  return (
    <SearchedResultsActionsMenu
      actions={[
        {
          key: "table",
          icon: <MdOutlineViewList />,
          title: content.layout.searchResult.plansList.expandedView.title,
          description: content.layout.searchResult.plansList.expandedView.description,
          onClick: tableView,
        },
        {
          key: "zoom",
          icon: <MdOutlineZoomIn />,
          title: content.layout.searchResult.plansList.zoomToObject.title,
          description: content.layout.searchResult.plansList.zoomToObject.description,
          onClick: zoomToPoint,
        },
        {
          key: "pan",
          icon: <MdOutlineZoomInMap />,
          title: content.layout.searchResult.plansList.panToObject.title,
          description: content.layout.searchResult.plansList.panToObject.description,
          onClick: goToPoint,
        },
        {
          key: "remove",
          icon: <MdDelete />,
          title: content.layout.searchResult.plansList.removeFromResults.title,
          description: content.layout.searchResult.plansList.removeFromResults.description,
          onClick: onRemove,
        },
      ]}
    />
  );
}
