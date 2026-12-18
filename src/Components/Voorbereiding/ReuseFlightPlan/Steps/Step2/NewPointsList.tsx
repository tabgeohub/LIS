import createYellowBorder from "@helpers/ArcGISHelpers/createYellowBorder";
import { useMapViewState } from "hooks/zustand/ui";
import usePointClick from "hooks/hover-click/usePointClick";
import { useContent } from "hooks/useContent";
import { usePointsStore } from "hooks/features";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useEffect, useMemo } from "react";
import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import usePointHover from "hooks/hover-click/usePointHover";
import FeatureCard from "../../../FlightPlan/Common/FeatureCard";

export default function NewPointsList() {
  const { selectedPlan, newPoints, setNewPoints } = useReuseFlightPlan();
  const { graphicsLayer } = useMapViewState();
  const { dbPoints } = usePointsStore();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  const activities = new Map(
    useConstSelectOptions("activiteiten").map(({ value, label }) => [
      String(value),
      label,
    ])
  );
  const organizations = new Map(
    useConstSelectOptions("organisaties").map(({ value, label }) => [
      String(value),
      label,
    ])
  );
  const content = useContent();
  const selected = new Set(newPoints);
  const planPointIds = useMemo(
    () => new Set(selectedPlan?.points.flatMap((p) => p.id) ?? []),
    [selectedPlan?.points]
  );
  const herhalenPoints = useMemo(
    () =>
      dbPoints.filter(
        (point) => point.herhalen && !planPointIds.has(point.id)
      ),
    [dbPoints, planPointIds]
  );

  usePointClick(dbPoints.filter((point) => newPoints.includes(point.id)));

  function handlePointChange(id: number) {
    if (selected.has(id)) {
      setNewPoints(newPoints.filter((p) => p !== id));
    } else {
      setNewPoints([...newPoints, id]);
    }
  }

  useEffect(() => {
    if (!graphicsLayer) return;
    graphicsLayer.graphics.removeAll();
    herhalenPoints.forEach((point) => {
      graphicsLayer.add(createYellowBorder(point));
    });
  }, [herhalenPoints, graphicsLayer]);

  if (!herhalenPoints.length) return null;

  return (
    <div className="px-2 pb-3">
      <p className="pb-1.5 text-xs text-slate-600">
        {content.voorbereiding.vluchtplanHergebruiken.step2.text3}
      </p>
      <div className="flight-plan-list thin-scrollbar max-h-56 overflow-y-auto">
        {herhalenPoints.map((point) => (
          <FeatureCard
            key={point.id}
            type="point"
            title={point.omschrijving}
            activity={
              activities.get(String(point.activiteit_id)) ??
              String(point.activiteit_id ?? "")
            }
            organization={
              organizations.get(String(point.organisatie_id)) ??
              String(point.organisatie_id ?? "")
            }
            note={point.specifiek_letten_op}
            date={point.datum}
            repeat
            selected={selected.has(point.id)}
            onMouseEnter={() => handleHoveredPoint(point)}
            onMouseLeave={handleRemoveHoverePoint}
            onToggle={() => handlePointChange(point.id)}
          />
        ))}
      </div>
    </div>
  );
}
