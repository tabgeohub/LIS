/* eslint-disable react-hooks/exhaustive-deps */
import { useContent } from "hooks/useContent";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useEffect, useMemo } from "react";
import { usePointsStore } from "hooks/features";
import usePointHover from "hooks/hover-click/usePointHover";
import FeatureCard from "../../../FlightPlan/Common/FeatureCard";
import {
  reuseSectionDividerClass,
  reuseSectionHeadingClass,
  reuseSectionListClass,
} from "./reuseStep2Chrome";

export default function CurrentPointsList() {
  const { selectedPlan, currentPoints, setCurrentPoints } =
    useReuseFlightPlan();
  const { dbPoints } = usePointsStore();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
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
    <div className="pb-3">
      <div className={reuseSectionDividerClass} role="separator" />
      <p className={reuseSectionHeadingClass}>
        {content.voorbereiding.vluchtplanHergebruiken.step2.text2}
      </p>
      <div className={reuseSectionListClass}>
        {points.map((point) => {
          const enriched = point as {
            id: number;
            omschrijving: string;
            herhalen?: number;
          };
          return (
            <FeatureCard
              key={enriched.id}
              type="point"
              density="name"
              title={enriched.omschrijving}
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
