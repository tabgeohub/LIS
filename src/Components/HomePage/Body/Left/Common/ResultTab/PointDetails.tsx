import PointDetailsPanel from "Components/HomePage/Body/Left/Common/PointDetailsPanel";
import {
  hidePointFromTable,
  useCanHideFromPointsTable,
} from "Components/HomePage/hooks/results/hidePointFromTable";
import useLogAction from "hooks/useLogAction";
import { EnrichedPointType } from "Types";

export default function PointDetails({
  setFase,
  clickedPoint,
}: {
  setFase: (value: string) => void;
  clickedPoint: EnrichedPointType | undefined;
}) {
  const logAction = useLogAction();
  const canHidePoints = useCanHideFromPointsTable();

  return (
    <PointDetailsPanel
      clickedPoint={clickedPoint}
      onBack={() => {
        setFase("list");
        logAction({
          message: `User clicked on back arrow`,
          step: "ResultTab - PointDe  ",
        });
      }}
      onRemoveFromResults={
        canHidePoints
          ? (point) => {
              hidePointFromTable(point.id);
              setFase("list");
            }
          : undefined
      }
      onDetailsToggle={() => {
        logAction({
          message: `User clicked on 'Details' icon button`,
          step: "ResultTab - PointDetails",
        });
      }}
    />
  );
}
