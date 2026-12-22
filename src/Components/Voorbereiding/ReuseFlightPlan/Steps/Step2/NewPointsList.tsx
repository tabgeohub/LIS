import createYellowBorder from "@helpers/ArcGISHelpers/createYellowBorder";
import { useMapViewState } from "hooks/zustand/ui";
import usePointClick from "hooks/hover-click/usePointClick";
import { useContent } from "hooks/useContent";
import { usePointsStore } from "hooks/features";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useEffect, useMemo } from "react";
import usePointHover from "hooks/hover-click/usePointHover";
import FeatureCard from "../../../FlightPlan/Common/FeatureCard";
import {
  reuseSectionDividerClass,
  reuseSectionHeadingClass,
  reuseSectionListClass,
} from "./reuseStep2Chrome";

export default function NewPointsList() {
  const { selectedPlan, newPoints, setNewPoints } = useReuseFlightPlan();
  const { graphicsLayer } = useMapViewState();
  const { dbPoints } = usePointsStore();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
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
    <div className="pb-3">
      <div className={reuseSectionDividerClass} role="separator" />
      <p className={reuseSectionHeadingClass}>
        {content.voorbereiding.vluchtplanHergebruiken.step2.text3}
      </p>
      <div className={reuseSectionListClass}>
        {herhalenPoints.map((point) => (
          <FeatureCard
            key={point.id}
            type="point"
            density="name"
            title={point.omschrijving}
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
