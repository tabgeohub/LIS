import usePointClick from "hooks/hover-click/usePointClick";
import usePointHover from "hooks/hover-click/usePointHover";
import useLogAction from "hooks/useLogAction";
import { FinishedPointType } from "Types/finished_plans";
import { TbMapPin } from "react-icons/tb";
import { ObservationCard } from "./ObservationCard";

export default function SinglePoint({
  point,
  selectedPoint,
  setSelectedPoint,
}: {
  point: FinishedPointType;
  selectedPoint: FinishedPointType;
  setSelectedPoint: (value: FinishedPointType) => void;
}) {
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  // @ts-ignore
  usePointClick([selectedPoint]);

  const logAction = useLogAction();

  return (
    <ObservationCard
      title={point.omschrijving || "Zonder naam"}
      type="Punt"
      icon={TbMapPin}
      tone="bg-blue-50 text-blue-700"
      selected={selectedPoint?.id === point?.id}
      attachmentCount={point.attachments?.filter(Boolean).length ?? 0}
      onMouseEnter={() => {
        // @ts-ignore
        handleHoveredPoint(point);
      }}
      onMouseLeave={handleRemoveHoverePoint}
      onClick={() => {
        setSelectedPoint(point);

        logAction({
          message: `User clicked on point ${point.omschrijving}`,
          step: "Second step - Edit point",
        });
      }}
    />
  );
}
