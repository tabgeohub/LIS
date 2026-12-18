import { useEffect, useMemo } from "react";
import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { usePointsStore } from "hooks/features";
import usePointHover from "hooks/hover-click/usePointHover";
import useDrawYellowMarkers from "hooks/hover-click/useDrawYellowMarkers";
import useLogAction from "hooks/useLogAction";
import { sortPointsWithSelectionOrder } from "helpers/points/sortPointsWithSelectionOrder";
import type { EnrichedPointType } from "Types";
import FeatureCard from "./FeatureCard";

export default function PointsList({ points, selected, toggle, herhalen }: {
  points: EnrichedPointType[];
  selected: number[];
  toggle: (id: number) => void;
  herhalen: boolean;
}) {
  const { dbPoints } = usePointsStore();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  const activities = new Map(useConstSelectOptions("activiteiten").map(({ value, label }) => [String(value), label]));
  const organizations = new Map(useConstSelectOptions("organisaties").map(({ value, label }) => [String(value), label]));
  const logAction = useLogAction();
  const sorted = useMemo(() => sortPointsWithSelectionOrder(points, selected), [points, selected]);
  const ids = new Set(selected);

  useDrawYellowMarkers({ selectedPointIds: selected, points: dbPoints });
  useEffect(() => {
    logAction({
      message: "User is selecting points",
      step: herhalen ? "Step 2" : "Step 3",
      newData: { selectedPoints: selected },
    });
  }, [selected, herhalen, logAction]);

  return sorted.map((point) => (
    <FeatureCard
      key={point.id}
      type="point"
      title={point.omschrijving}
      activity={lookup(activities, point.activiteit_id)}
      organization={lookup(organizations, point.organisatie_id)}
      note={point.specifiek_letten_op}
      date={point.datum}
      repeat={herhalen}
      selected={ids.has(point.id)}
      onMouseEnter={() => handleHoveredPoint(point)}
      onMouseLeave={handleRemoveHoverePoint}
      onToggle={() => toggle(point.id)}
    />
  ));
}

function lookup(options: Map<string, string>, id: string) {
  if (id == null || id === "") return undefined;
  return options.get(String(id)) ?? String(id);
}
