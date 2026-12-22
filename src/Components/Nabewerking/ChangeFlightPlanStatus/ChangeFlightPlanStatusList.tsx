import { FlightPlanType } from "Types";
import SinglePlan from "./FlightPlan";

export function ChangeFlightPlanStatusList(props: {
  filteredPlans: FlightPlanType[] | undefined;
  filterTerm: string;
  emptyLabel: string;
}) {
  const plans = props.filteredPlans?.filter((plan) =>
    plan.vluchtnummer.toLowerCase().includes(props.filterTerm.toLowerCase())
  );

  return (
    <div className="flight-plan-list">
      {plans && plans.length === 0 && (
        <p role="status" className="p-4 text-center text-sm text-shell-label">
          {props.filterTerm ? "Geen vluchtplannen gevonden." : props.emptyLabel}
        </p>
      )}
      {plans?.map((plan) => (
        <SinglePlan plan={plan} key={plan.id} />
      ))}
    </div>
  );
}
