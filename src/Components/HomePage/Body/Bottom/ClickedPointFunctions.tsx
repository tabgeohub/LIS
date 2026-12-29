import React, { useCallback } from "react";
import Point from "@arcgis/core/geometry/Point";
import { useMapViewState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { usePointsStore } from "hooks/features";
import { MdDelete, MdOutlineZoomIn, MdOutlineZoomInMap } from "react-icons/md";
import { EnrichedPointType } from "Types";
import { useDeleteData } from "api-hooks/mutations";
import MenuItem from "./common/MenuItem";
import SearchedResultsActionsMenu from "Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu";

function ClickedPointFunctions({
  clickedPoint,
  chrome = "bottom",
}: {
  clickedPoint: EnrichedPointType | undefined;
  chrome?: "bottom" | "search";
}) {
  const { pointsTable, setPointsTable } = useOpenTable();

  const { mapView } = useMapViewState();

  const { setPoints } = usePointsStore();

  const { deleteData } = useDeleteData(`/points`);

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

  const removePoint = useCallback(() => {
    if (!clickedPoint) return;

    deleteData({ id: clickedPoint.id, onSuccess: () => {
      const filteredPoints = pointsTable?.filter((p) => p.id !== clickedPoint?.id);
      setPointsTable(filteredPoints);
      setPoints(filteredPoints);

      logAction({
        message: `User clicked on 'Verwijderen uit resultaten'`,
        step: "BottomTabs - ClickedPointFunctions",
      });
    },

    });
  }, [clickedPoint, pointsTable, deleteData, setPointsTable, setPoints, logAction]);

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
          {
            key: "remove",
            icon: <MdDelete />,
            title: menu.removeFromResults.title,
            description: menu.removeFromResults.description,
            onClick: removePoint,
          },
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

      <MenuItem
        icon={<MdDelete />}
        title={menu.removeFromResults.title}
        description={menu.removeFromResults.description}
        onClick={removePoint}
      />
    </div>
  );
}

export default React.memo(ClickedPointFunctions);
