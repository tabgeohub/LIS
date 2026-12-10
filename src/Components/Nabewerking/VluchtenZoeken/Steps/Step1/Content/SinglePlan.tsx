import useLogAction from "hooks/useLogAction";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { LuWaypoints } from "react-icons/lu";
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
      className="relative"
      onClick={() => {
        handleClick(plan, setSelectedPlan);
        logFlightPlanRowClick(logAction, plan.vluchtnummer);
      }}
      onMouseEnter={() => handleHover(plan)}
      onMouseLeave={handleMouseLeave}
    >
      <FlightPlanSummary
        plan={plan}
        trailing={
          <div className="absolute bottom-0 right-4 mt-4">
            <LuWaypoints className="size-4 text-primary" aria-hidden />
            <div className="absolute -right-3 bottom-2 rounded-full bg-primary px-1.5 text-[10px] font-semibold text-white">
              {plan.points_data.length + plan.geometries.length}
            </div>
          </div>
        }
      />
    </FlightPlanClickableRow>
  );
}
