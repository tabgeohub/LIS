import { FiList } from "react-icons/fi";
import { FlightPlanType } from "Types";
import SinglePlan from "./SinglePlan";
import Loading from "./Loading";
import { AllPlansCheckbox } from "./AllPlansCheckbox";
import {
  removeFlightPlanEmptyCardClass,
  removeFlightPlanEmptyIconClass,
  removeFlightPlanListClass,
} from "./removeFlightPlanChrome";
import { resolveRemoveFlightPlanListView } from "./resolveRemoveFlightPlanListView";

export function RemoveFlightPlanList(props: {
  showAllPlans: boolean;
  setShowAllPlans: (value: boolean) => void;
  loading: boolean;
  allPlans: FlightPlanType[] | undefined;
  emptyMessage: string;
}) {
  const { loading, allPlans, emptyMessage } = props;
  const view = resolveRemoveFlightPlanListView({ loading, allPlans });

  return (
    <>
      <AllPlansCheckbox
        showAllPlans={props.showAllPlans}
        setShowAllPlans={props.setShowAllPlans}
      />
      <div className={removeFlightPlanListClass}>
        {view === "loading" && <Loading />}
        {view === "empty" && (
          <div role="status" className={removeFlightPlanEmptyCardClass}>
            <FiList aria-hidden className={removeFlightPlanEmptyIconClass} />
            <p className="min-w-0">{emptyMessage.trim()}</p>
          </div>
        )}
        {view === "list" &&
          allPlans?.map((plan: FlightPlanType) => (
            <SinglePlan key={plan.id} plan={plan} />
          ))}
      </div>
    </>
  );
}
