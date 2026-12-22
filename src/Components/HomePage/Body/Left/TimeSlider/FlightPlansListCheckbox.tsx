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
    <div className="flex h-full min-h-0 flex-col bg-shell-ribbon">
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-shell-border bg-white px-3 py-2">
        <button
          type="button"
          className="rounded text-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => state.setSelectedPlanIds(state.plans.map((plan) => plan.id))}
        >
          Selecteer alle
        </button>
        <span className="text-shell-border" aria-hidden="true">|</span>
        <button
          type="button"
          className="rounded text-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => state.setSelectedPlanIds([])}
        >
          Deselecteer alle
        </button>
      </div>
      <div className="flight-plan-list min-h-0 flex-1 overflow-y-auto p-3">
        {state.plans.map((plan) => (
          <label
            key={plan.id}
            data-selected={selectedIds.has(plan.id)}
            className="flight-plan-card cursor-pointer gap-3 p-3 transition-colors hover:border-primary focus-within:ring-2 focus-within:ring-primary/40"
          >
            <input
              type="checkbox"
              checked={selectedIds.has(plan.id)}
              onChange={() => state.togglePlan(plan.id)}
              className="mt-1.5 size-4 shrink-0 accent-primary"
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
    <div className="h-full overflow-auto bg-shell-ribbon p-3">
      <p role="status" className="rounded-lg border border-shell-border bg-white p-4 text-sm text-shell-label">{text}</p>
    </div>
  );
}
