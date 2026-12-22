import { FlightPlanType } from "Types";
import Details from "./Details";
import Header from "./Header";

export default function FlightPlanDetails({
  flightPlan,
  setFlightPlanDetails,
  onRemove,
}: {
  flightPlan: FlightPlanType;
  setFlightPlanDetails: (value: boolean) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Header
        flightPlan={flightPlan}
        setFlightPlanDetails={setFlightPlanDetails}
        onRemove={onRemove}
      />

      {flightPlan && <Details flightPlan={flightPlan} />}
    </div>
  );
}
