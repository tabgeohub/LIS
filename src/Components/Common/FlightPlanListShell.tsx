import { useEffect, useMemo, useState, type ReactNode } from "react";
import { FiSearch } from "react-icons/fi";
import type { FlightPlanType } from "Types";
import FlightPlanClickableRow from "./FlightPlanClickableRow";
import FlightPlanSummary from "./FlightPlanSummary";
import { flightPlanListCountClass } from "./flightPlanSummaryChrome";

export type FlightPlanListItem = Pick<
  FlightPlanType,
  "id" | "vluchtnummer" | "datum" | "omschrijving" | "aanvullende" | "hoofdthema"
> & {
  is_finished?: boolean;
  status?: string;
};

export default function FlightPlanListShell<T extends FlightPlanListItem>({
  plans,
  selectedPlanId,
  onSelectPlan,
  footer,
  emptyMessage = "Geen vluchtplannen",
  filterResetDeps,
  showStatus = false,
  searchPlaceholder = "Filter resultaten",
  filterBy,
}: {
  plans: T[];
  selectedPlanId: number | null | undefined;
  onSelectPlan: (plan: T) => void;
  footer: ReactNode;
  emptyMessage?: string;
  filterResetDeps?: unknown[];
  showStatus?: boolean;
  searchPlaceholder?: string;
  filterBy?: (plan: T, term: string) => boolean;
}) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (filterResetDeps === undefined) return;
    setSearch("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, filterResetDeps);

  const filteredPlans = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return plans;
    return plans.filter((plan) =>
      filterBy
        ? filterBy(plan, term)
        : (plan.vluchtnummer ?? "").toLowerCase().includes(term) ||
          (plan.omschrijving ?? "").toLowerCase().includes(term)
    );
  }, [plans, search, filterBy]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="shrink-0 border-b border-border bg-white px-3 pb-1.5 pt-2">
        <label className="flex h-9 min-w-0 items-center gap-2 rounded-control border border-border px-2 focus-within:border-primary">
          <FiSearch aria-hidden className="shrink-0 text-text-muted" />
          <input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <p role="status" className={flightPlanListCountClass}>
          {filteredPlans.length}{" "}
          {filteredPlans.length === 1 ? "resultaat" : "resultaten"}
        </p>
      </div>

      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto !gap-1.5">
        {filteredPlans.length === 0 && (
          <p className="p-4 text-center text-sm text-text-muted">{emptyMessage}</p>
        )}
        {filteredPlans.map((plan) => (
          <FlightPlanClickableRow
            key={plan.id}
            compact
            selected={plan.id === selectedPlanId}
            onMouseEnter={() => undefined}
            onMouseLeave={() => undefined}
            onClick={() => onSelectPlan(plan)}
          >
            <FlightPlanSummary
              plan={{
                vluchtnummer: plan.vluchtnummer,
                datum: plan.datum,
                omschrijving: plan.omschrijving,
                aanvullende: plan.aanvullende,
                hoofdthema: plan.hoofdthema,
                status: showStatus
                  ? plan.is_finished
                    ? "finished"
                    : plan.status
                  : undefined,
              }}
              showStatus={showStatus}
            />
          </FlightPlanClickableRow>
        ))}
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white p-2">
        {footer}
      </div>
    </div>
  );
}
