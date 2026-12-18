import type { EnrichedPointType } from "Types";
import ActionButtons from "./ActionButtons";
import usePointHover from "hooks/hover-click/usePointHover";
import { useDeletePointState } from "../../state/useDeletePointState";

export default function SinglePoint({ point }: { point: EnrichedPointType }) {
  const { selectedPoints, setSelectedPoints } = useDeletePointState();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  const selected = selectedPoints[0]?.id === point.id;

  return (
    <div
      onMouseEnter={() => handleHoveredPoint(point)}
      onMouseLeave={handleRemoveHoverePoint}
      className={`flex items-center border-b border-slate-100 pl-3 pr-2 text-sm ${selected ? "bg-blue-50 text-blue-900" : "text-slate-800 hover:bg-slate-50"}`}
    >
      <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2.5 py-2">
        <input type="radio" name="selectedPoint" checked={selected}
          onChange={() => setSelectedPoints([point])}
          className="size-3.5 shrink-0 cursor-pointer accent-blue-600" />
        <span className="break-words min-w-0">{point.omschrijving}</span>
      </label>
      <ActionButtons point={point} />
    </div>
  );
}
