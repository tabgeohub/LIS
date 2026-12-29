/* eslint-disable react-hooks/exhaustive-deps */
import { useMapViewState } from "hooks/zustand/ui";
import { useEffect, useRef, useState } from "react";
import { FlightPlanType } from "Types";
import { createQuadrantGraphic } from "helpers/ArcGISHelpers/createQuadrantGraphic";
import FlightPlansList from "./FlightPlansList";
import FlightPlanDetails from "./FlightPlanDetails";

export default function FlightPlans({
  setFase,
  flightPlansData,
  onRemoveFlightPlan,
}: {
  setFase: (value: string) => void;
  flightPlansData: FlightPlanType[];
  onRemoveFlightPlan: (id: number) => void;
}) {
  const originalGraphicsMap = useRef<Map<string, __esri.Graphic>>(new Map());
  const [flightPlanDetails, setFlightPlanDetails] = useState(false);
  const [flightPlan, setFlightPlan] = useState<FlightPlanType | null>(null);

  const { mapView, graphicsLayer } = useMapViewState();

  // A plan can also be removed from the results through its bottom table.
  const showDetails =
    flightPlanDetails &&
    flightPlan !== null &&
    flightPlansData.some((plan) => plan.id === flightPlan.id);

  const hasRunStar = useRef(false);

  useEffect(() => {
    if (hasRunStar.current) return;
    if (mapView && graphicsLayer) {
      graphicsLayer.removeAll();

      flightPlansData?.forEach((plan) => {
        const quadrantGraphic = createQuadrantGraphic(plan.points);

        quadrantGraphic.attributes = { id: plan.id };
        graphicsLayer.add(quadrantGraphic);

        originalGraphicsMap.current.set(String(plan.id), quadrantGraphic);
      });
    }
  }, [flightPlansData]);

  return (
    <div className="h-full min-h-0">
      {!showDetails && (
        <FlightPlansList
          flightPlansData={flightPlansData}
          setFase={setFase}
          setFlightPlan={setFlightPlan}
          setFlightPlanDetails={setFlightPlanDetails}
          originalGraphicsMap={originalGraphicsMap}
          flightPlan={flightPlan}
        />
      )}

      {showDetails && (
        <FlightPlanDetails
          flightPlan={flightPlan}
          setFlightPlanDetails={setFlightPlanDetails}
          onRemove={() => {
            onRemoveFlightPlan(flightPlan.id);
            setFlightPlan(null);
            setFlightPlanDetails(false);
          }}
        />
      )}
    </div>
  );
}
