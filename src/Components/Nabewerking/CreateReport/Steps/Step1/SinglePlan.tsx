import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import { useCreateReportState } from "Components/Nabewerking/CreateReport/state/useCreateReportState";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useFinishedPlanMapHighlight } from "hooks/hover-click/useFinishedPlanMapHighlight";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { useCreateReportPlanClick } from "./useCreateReportPlanClick";

export default function SinglePlan({ plan }: { plan: FinishedFlightPlanType }) {
  const { selectedPlan, setSelectedPlan } = useCreateReportState();
  const { handleHover, handleMouseLeave } =
    useFinishedPlanMapHighlight("createReport");
  const onClick = useCreateReportPlanClick(plan, setSelectedPlan);

  return (
    <FlightPlanClickableRow
      selected={selectedPlan?.id === plan.id}
      onMouseEnter={() => handleHover(plan)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <FlightPlanSummary plan={plan} showStatus />
    </FlightPlanClickableRow>
  );
}
