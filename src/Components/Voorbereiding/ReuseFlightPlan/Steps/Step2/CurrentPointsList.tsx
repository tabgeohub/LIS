/* eslint-disable react-hooks/exhaustive-deps */
import { useContent } from "hooks/useContent";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useEffect, useMemo } from "react";
import { usePointsStore } from "hooks/features";
import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import usePointHover from "hooks/hover-click/usePointHover";
import FeatureCard from "../../../FlightPlan/Common/FeatureCard";

export default function CurrentPointsList() {
  const { selectedPlan, currentPoints, setCurrentPoints } =
    useReuseFlightPlan();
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
  const selected = new Set(currentPoints);

  useEffect(() => {
    if (!selectedPlan) return;
    setCurrentPoints(selectedPlan.points.flatMap((p) => p.id));
  }, [selectedPlan]);

  const points = useMemo(() => {
    return (selectedPlan?.points ?? []).map((point) => {
      const enriched = dbPoints.find((db) => db.id === point.id);
      return enriched ?? point;
    });
  }, [selectedPlan?.points, dbPoints]);

  function handlePointChange(id: number) {
    if (selected.has(id)) {
      setCurrentPoints(currentPoints.filter((p) => p !== id));
    } else {
      setCurrentPoints([...currentPoints, id]);
    }
  }

  if (!points.length) return null;

  return (
    <div className="px-2 pb-3">
      <p className="pb-1.5 pt-2 text-xs text-slate-600">
        {content.voorbereiding.vluchtplanHergebruiken.step2.text2}
      </p>
      <div className="flight-plan-list thin-scrollbar max-h-56 overflow-y-auto">
        {points.map((point) => {
          const enriched = point as {
            id: number;
            omschrijving: string;
            activiteit_id?: string;
            organisatie_id?: string;
            specifiek_letten_op?: string;
            datum?: string;
            herhalen?: number;
          };
          return (
            <FeatureCard
              key={enriched.id}
              type="point"
              title={enriched.omschrijving}
              activity={
                enriched.activiteit_id
                  ? activities.get(String(enriched.activiteit_id)) ??
                    String(enriched.activiteit_id)
                  : undefined
              }
              organization={
                enriched.organisatie_id
                  ? organizations.get(String(enriched.organisatie_id)) ??
                    String(enriched.organisatie_id)
                  : undefined
              }
              note={enriched.specifiek_letten_op}
              date={enriched.datum}
              repeat={Number(enriched.herhalen) === 1}
              selected={selected.has(enriched.id)}
              onMouseEnter={() => {
                if ("latitude" in enriched) {
                  handleHoveredPoint(enriched as never);
                }
              }}
              onMouseLeave={handleRemoveHoverePoint}
              onToggle={() => handlePointChange(enriched.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
