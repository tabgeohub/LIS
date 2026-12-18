import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { useTimesliderFlightPlans } from "./useTimesliderFlightPlans";

export default function FlightPlansListCheckbox() {
  const state = useTimesliderFlightPlans();
  const selectedIds = new Set(state.selectedPlanIds);

  if (!state.hasRange) {
    return <StatusMessage text="Selecteer een periode met de timeslider." />;
  }
  if (state.loading) return <StatusMessage text="Laden..." />;
  if (!state.plans.length) {
    return <StatusMessage text="Er zijn geen vluchtplannen in deze periode." />;
  }

  return (
    <div className="h-full overflow-auto">
      <div className="flex gap-x-2 pl-2 pt-2">
        <button
          type="button"
          className="text-primary text-xs font-semibold"
          onClick={() => state.setSelectedPlanIds(state.plans.map((plan) => plan.id))}
        >
          Selecteer alle
        </button>
        <span className="text-gray-500 text-xs font-semibold">|</span>
        <button
          type="button"
          className="text-primary text-xs font-semibold"
          onClick={() => state.setSelectedPlanIds([])}
        >
          Deselecteer alle
        </button>
      </div>
      <div className="flight-plan-list mt-1">
        {state.plans.map((plan) => (
          <label
            key={plan.id}
            data-selected={selectedIds.has(plan.id)}
            className="flight-plan-card cursor-pointer gap-2 p-3"
          >
            <input
              type="checkbox"
              checked={selectedIds.has(plan.id)}
              onChange={() => state.togglePlan(plan.id)}
              className="mt-1.5 shrink-0 accent-primary"
            />
            <FlightPlanSummary
              plan={plan}
              count={(plan.points_data?.length ?? 0) + (plan.geometries?.length ?? 0)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}

function StatusMessage({ text }: { text: string }) {
  return (
    <div className="h-full overflow-auto">
      <p className="px-2 py-2 text-[12px] text-text-muted">{text}</p>
    </div>
  );
}
