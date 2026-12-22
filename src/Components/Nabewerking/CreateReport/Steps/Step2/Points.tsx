import { FinishedPointType } from "Types/finished_plans";
import { TbMapPin } from "react-icons/tb";
import { FiImage } from "react-icons/fi";
import { usePointHandlers } from "./hooks/usePointHandlers";
import { useMemo } from "react";
import { sortPointsByImageCount } from "Components/HomePage/helpers/points/sortPointsByImageCount";

interface PointsProps {
  points: FinishedPointType[];
  selectedPoints: number[];
  onSelectPoint: (point: FinishedPointType) => void;
  onFocusPoint: (pointId: number) => void;
}

export default function Points({
  points,
  selectedPoints,
  onSelectPoint,
  onFocusPoint,
}: PointsProps) {
  const { handleHoveredPoint, handleRemoveHoveredPoint } = usePointHandlers();
  const orderedPoints = useMemo(
    () => sortPointsByImageCount(points),
    [points]
  );

  return (
    <>
      {orderedPoints.map((point) => (
        <div
          className="flight-plan-card items-center gap-3 p-3"
          data-selected={selectedPoints.includes(point.id)}
          key={point.id}
          onMouseEnter={() => handleHoveredPoint(point)}
          onMouseLeave={handleRemoveHoveredPoint}
        >
          <input
            type="checkbox"
            className="checkboxClass"
            onChange={() => onSelectPoint(point)}
            checked={selectedPoints.includes(point.id)}
            aria-label={`Selecteer ${point.omschrijving}`}
          />
          <button type="button"
            onClick={() => onFocusPoint(point.id)}
            className="flex min-w-0 flex-1 items-center gap-3 rounded text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-700"><TbMapPin className="size-5" aria-hidden /></span>
            <span className="min-w-0 flex-1"><span className="block break-words font-semibold text-shell-text">{point.omschrijving}</span>
              <span className="mt-1 flex items-center gap-3 text-sm text-shell-label"><span>Punt</span>
                {Boolean(point.attachments?.filter(Boolean).length) && <span className="inline-flex items-center gap-1"><FiImage aria-hidden />{point.attachments.filter(Boolean).length}<span className="sr-only">foto's</span></span>}
              </span>
            </span>
          </button>
        </div>
      ))}
    </>
  );
}



