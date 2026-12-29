import React, { useCallback } from "react";
import Point from "@arcgis/core/geometry/Point";
import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { MdDelete, MdOutlineZoomIn, MdOutlineZoomInMap } from "react-icons/md";
import { EnrichedPointType } from "Types";
import MenuItem from "./common/MenuItem";
import SearchedResultsActionsMenu from "Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu";

function ClickedPointFunctions({
  clickedPoint,
  chrome = "bottom",
  onRemoveFromResults,
}: {
  clickedPoint: EnrichedPointType | undefined;
  chrome?: "bottom" | "search";
  /** Hides the point from the list that opened this menu. Omit to leave the action out. */
  onRemoveFromResults?: (point: EnrichedPointType) => void;
}) {
  const { mapView } = useMapViewState();

  const logAction = useLogAction();
  const content = useContent();

  const zoomToPoint = useCallback(() => {
    if (mapView && clickedPoint) {
      mapView.zoom = 15;
      const pt = new Point({
        longitude: clickedPoint.longitude,
        latitude: clickedPoint.latitude,
      });
      mapView.goTo(pt);

      logAction({
        message: `User clicked on 'Zoom naar object'`,
        step: "BottomTabs - ClickedPointFunctions",
      });
    }
  }, [mapView, clickedPoint, logAction]);

  const goToPoint = useCallback(() => {
    if (mapView && clickedPoint) {
      const pt = new Point({
        longitude: clickedPoint.longitude,
        latitude: clickedPoint.latitude,
      });
      mapView.goTo(pt);

      logAction({
        message: `User clicked on 'Verschuif naar object'`,
        step: "BottomTabs - ClickedPointFunctions",
      });
    }
  }, [mapView, clickedPoint, logAction]);

  const removePoint = () => {
    if (!clickedPoint || !onRemoveFromResults) return;

    onRemoveFromResults(clickedPoint);

    logAction({
      message: `User clicked on 'Verwijderen uit resultaten'`,
      step: "BottomTabs - ClickedPointFunctions",
    });
  };

  const menu = content.bottomSection.clickedPointFunctions.menu;

  if (chrome === "search") {
    return (
      <SearchedResultsActionsMenu
        embedded
        actions={[
          {
            key: "zoom",
            icon: <MdOutlineZoomIn />,
            title: menu.zoomToObject.title,
            description: menu.zoomToObject.description,
            onClick: zoomToPoint,
          },
          {
            key: "pan",
            icon: <MdOutlineZoomInMap />,
            title: menu.panToObject.title,
            description: menu.panToObject.description,
            onClick: goToPoint,
          },
          ...(onRemoveFromResults
            ? [
                {
                  key: "remove",
                  icon: <MdDelete />,
                  title: menu.removeFromResults.title,
                  description: menu.removeFromResults.description,
                  onClick: removePoint,
                },
              ]
            : []),
        ]}
      />
    );
  }

  return (
    <div>
      <MenuItem
        icon={<MdOutlineZoomIn />}
        title={menu.zoomToObject.title}
        description={menu.zoomToObject.description}
        onClick={zoomToPoint}
      />

      <MenuItem
        icon={<MdOutlineZoomInMap />}
        title={menu.panToObject.title}
        description={menu.panToObject.description}
        onClick={goToPoint}
      />

      {onRemoveFromResults && (
        <MenuItem
          icon={<MdDelete />}
          title={menu.removeFromResults.title}
          description={menu.removeFromResults.description}
          onClick={removePoint}
        />
      )}
    </div>
  );
}

export default React.memo(ClickedPointFunctions);
