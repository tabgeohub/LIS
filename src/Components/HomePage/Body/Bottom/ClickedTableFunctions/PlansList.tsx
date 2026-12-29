import {
  useHiddenSearchResults,
  useMapViewState,
  useOpenTable,
} from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import {
  MdListAlt,
  MdOutlineZoomIn,
  MdOutlineZoomInMap,
  MdDelete,
} from "react-icons/md";
import MenuItem from "../common/MenuItem";
import {
  panMapToFlightPlan,
  zoomMapToFlightPlan,
} from "@helpers/ArcGISHelpers/flightPlanMapActions";
import { useBottomCompactListView } from "Components/HomePage/hooks/bottom/useBottomCompactListView";

export default function PlansList() {
  const { mapView } = useMapViewState();
  const {
    flightPlanData: flightPlan,
    setFlightPlanData,
    setOpenTable,
  } = useOpenTable();
  const { hidePlan } = useHiddenSearchResults();
  const listView = useBottomCompactListView();

  const zoomToPoint = () => {
    if (flightPlan) {
      zoomMapToFlightPlan({ mapView, flightPlan });
    }
  };

  const goToPoint = () => {
    if (flightPlan) {
      panMapToFlightPlan({ mapView, flightPlan });
    }
  };

  function removeFromResults() {
    if (!flightPlan) return;
    hidePlan(flightPlan.id);
    setFlightPlanData(null);
    setOpenTable(false);
  }

  const content = useContent();

  return (
    <div>
      <MenuItem
        icon={<MdListAlt />}
        title={content.bottomSection.plansList.compactView.title}
        description={content.bottomSection.plansList.compactView.description}
        onClick={listView}
      />

      <MenuItem
        icon={<MdOutlineZoomIn />}
        title={content.bottomSection.plansList.zoomToObject.title}
        description={content.bottomSection.plansList.zoomToObject.description}
        onClick={zoomToPoint}
      />

      <MenuItem
        icon={<MdOutlineZoomInMap />}
        title={content.bottomSection.plansList.panToObject.title}
        description={content.bottomSection.plansList.panToObject.description}
        onClick={goToPoint}
      />

      <MenuItem
        icon={<MdDelete />}
        title={content.bottomSection.plansList.removeFromResults.title}
        description={
          content.bottomSection.plansList.removeFromResults.description
        }
        onClick={removeFromResults}
      />
    </div>
  );
}
