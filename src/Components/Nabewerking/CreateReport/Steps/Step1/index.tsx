import SinglePlan from "./SinglePlan";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useContent } from "hooks/useContent";
import { useCreateReportFilterAndSortPlans } from "../../hooks/useCreateReportFilterAndSortPlans";

export default function Step1({ plans }: { plans: FinishedFlightPlanType[] }) {
  const { filteredPlans } = useCreateReportFilterAndSortPlans(plans);
  const content = useContent();

  return (
    <div className="h-full">
      <div className="flight-plan-list">
        {filteredPlans?.length === 0 && (
          <div className="flex flex-col items-center justify-center">
            <p className="p-4 text-center text-sm text-shell-label">
              {content.nabewerking.createReport.noPlans}{" "}
            </p>
          </div>
        )}

        {filteredPlans?.map((plan) => (
          <SinglePlan key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}
