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

  const [clickedPointPosition, setClickedPointPosition] = useState<{
    top: number;
    left: number;
  }>();

  // A plan can also be removed from the results through its bottom table.
  const showDetails =
    flightPlanDetails &&
    flightPlan !== null &&
    flightPlansData.some((plan) => plan.id === flightPlan.id);

  const popupRef = useRef<HTMLDivElement | null>(null);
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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setClickedPointPosition(undefined);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setClickedPointPosition(undefined);
    };

    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="h-full min-h-0">
      {!showDetails && (
        <FlightPlansList
          flightPlansData={flightPlansData}
          setFase={setFase}
          setFlightPlan={setFlightPlan}
          setFlightPlanDetails={setFlightPlanDetails}
          setClickedPointPosition={setClickedPointPosition}
          popupRef={popupRef}
          originalGraphicsMap={originalGraphicsMap}
          clickedPointPosition={clickedPointPosition!}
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
            setClickedPointPosition(undefined);
          }}
        />
      )}
    </div>
  );
}
