import { useEffect } from "react";
import type { EnrichedPointType } from "Types";
import usePointClick from "hooks/hover-click/usePointClick";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { useDeletePointState } from "../../state/useDeletePointState";
import SinglePoint from "./SinglePoint";

export function DeletePointsList({ sortedPoints }: { sortedPoints: EnrichedPointType[] }) {
  const content = useContent();
  const { selectedPoints } = useDeletePointState();
  const logAction = useLogAction();
  usePointClick(selectedPoints);

  useEffect(() => {
    logAction({ message: "User is selecting points", step: "Main step", newData: { points: selectedPoints } });
  }, [selectedPoints]);

  return (
    <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
      {!sortedPoints.length && (
        <p className="p-4 text-center text-sm text-slate-500">
          {content.tools.aandachtspuntenVerwijderen.pointsList.noPoints}
        </p>
      )}
      {sortedPoints.map((point) => <SinglePoint key={point.id} point={point} />)}
    </div>
  );
}
