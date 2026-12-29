import { FlightPlanType } from "Types";
import Header from "./Header";
import List from "./List";
import { useState } from "react";

export default function FlightPlansList({
  flightPlansData,
  setFase,
  setFlightPlan,
  setFlightPlanDetails,
  originalGraphicsMap,
  flightPlan,
}: {
  flightPlansData: FlightPlanType[];
  setFase: (value: string) => void;
  setFlightPlan: (value: FlightPlanType | null) => void;
  setFlightPlanDetails: (value: boolean) => void;
  originalGraphicsMap: React.MutableRefObject<Map<string, __esri.Graphic>>;
  flightPlan: FlightPlanType | null;
}) {
  const [starredPlans, setStarredPlans] = useState<FlightPlanType[]>([]);

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <Header
        flightPlansData={flightPlansData}
        setFase={setFase}
        starredPlans={starredPlans}
        setStarredPlans={setStarredPlans}
      />

      <List
        flightPlansData={flightPlansData}
        originalGraphicsMap={originalGraphicsMap}
        setFlightPlanDetails={setFlightPlanDetails}
        flightPlan={flightPlan}
        setFlightPlan={setFlightPlan}
        starredPlans={starredPlans}
        setStarredPlans={setStarredPlans}
      />
    </div>
  );
}
