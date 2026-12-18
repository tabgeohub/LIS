import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import { usePlanClick } from "hooks/hover-click/usePlanClick";
import usePlanHover from "hooks/hover-click/usePlanHover";
import useLogAction from "hooks/useLogAction";
import { useDeleteFlightPlan } from "Components/Voorbereiding/RemoveFlightPlan/useDeleteFlightPlan";
import { FlightPlanType } from "Types";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";

export default function SinglePlan({ plan }: { plan: FlightPlanType }) {
  const { handleClick } = usePlanClick();
  const { handleHover, handleMouseLeave } = usePlanHover();

  const { selectedPlan, setSelectedPlan } = useDeleteFlightPlan();

  const logAction = useLogAction();

  return (
    <FlightPlanClickableRow
      selected={selectedPlan?.id === plan.id}
      onMouseEnter={() => handleHover(plan)}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        handleClick(plan, setSelectedPlan);

        logAction({
          message: `User clicked on flight plan ${plan.vluchtnummer} to delete`,
        });
      }}
    >
      <FlightPlanSummary plan={plan} showStatus />
    </FlightPlanClickableRow>
  );
}
