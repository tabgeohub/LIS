import useLogAction from "hooks/useLogAction";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useFinishedPlanMapHighlight } from "hooks/hover-click/useFinishedPlanMapHighlight";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import { logFlightPlanRowClick } from "Components/Common/logFlightPlanRowClick";

export default function SinglePlan({ plan }: { plan: FinishedFlightPlanType }) {
  const { selectedPlan, setSelectedPlan } = useFinishedPlansState();
  const { handleClick, handleHover, handleMouseLeave } =
    useFinishedPlanMapHighlight("vluchtenZoeken");
  const logAction = useLogAction();

  return (
    <FlightPlanClickableRow
      selected={selectedPlan?.id === plan.id}
      onClick={() => {
        handleClick(plan, setSelectedPlan);
        logFlightPlanRowClick(logAction, plan.vluchtnummer);
      }}
      onMouseEnter={() => handleHover(plan)}
      onMouseLeave={handleMouseLeave}
    >
      <FlightPlanSummary
        plan={plan}
        count={(plan.points_data?.length ?? 0) + (plan.geometries?.length ?? 0)}
      />
    </FlightPlanClickableRow>
  );
}
