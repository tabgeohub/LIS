import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { MdDelete, MdOutlineZoomIn, MdOutlineZoomInMap } from "react-icons/md";
import { FlightPlanType } from "Types";
import { computeFlightPlanCentroid } from "@helpers/ArcGISHelpers/computeFlightPlanCentroid";
import { getFlightPlanPoints } from "@helpers/ArcGISHelpers/createPlanBoundingBoxGraphic";
import SearchedResultsActionsMenu from "../../shared/SearchedResultsActionsMenu";

export default function ClickedPlan({
  flightPlan,
}: {
  flightPlan: FlightPlanType;
}) {
  const logAction = useLogAction();

  const { mapView } = useMapViewState();

  const getPlanCenter = () =>
    computeFlightPlanCentroid({
      points: getFlightPlanPoints(flightPlan),
    });

  const zoomToPoint = () => {
    if (mapView && flightPlan) {
      const center = getPlanCenter();
      if (center) {
        mapView.goTo({ target: center, zoom: 8 });

        logAction({
          message: "User clicked 'Zoom to point' button to zoom to the plan",
          newData: {
            vluchtnummer: flightPlan.vluchtnummer,
            planId: flightPlan.id,
            centerOfPlan: center,
          },
        });
      }
    }
  };

  const goToPoint = () => {
    if (mapView && flightPlan) {
      const center = getPlanCenter();
      if (center) {
        mapView.goTo(center);

        logAction({
          message: "User clicked 'Go to point' button to go to the plan",
          newData: {
            vluchtnummer: flightPlan.vluchtnummer,
            planId: flightPlan.id,
            centerOfPlan: center,
          },
        });
      }
    }
  };

  const content = useContent();

  const labels = content.layout.searchResult.plansList;
  return (
    <SearchedResultsActionsMenu
      embedded
      actions={[
        { key: "expanded", icon: <MdOutlineZoomIn />, title: labels.expandedView.title, description: labels.expandedView.description, onClick: zoomToPoint },
        { key: "zoom", icon: <MdOutlineZoomInMap />, title: labels.zoomToObject.title, description: labels.zoomToObject.description, onClick: goToPoint },
        { key: "remove", icon: <MdDelete />, title: labels.removeFromResults.title, description: labels.removeFromResults.description },
      ]}
    />
  );
}
