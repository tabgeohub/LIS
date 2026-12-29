import { useMemo } from "react";
import { FiFilter, FiSearch } from "react-icons/fi";
import SinglePlan from "./SinglePlan";
import Buttons from "./Buttons";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import Filter from "Components/Voorbereiding/ReuseFlightPlan/Common/Filter";
import Loading from "Components/Voorbereiding/ReuseFlightPlan/Common/Loading";
import { useAuth } from "hooks/zustand/ui";
import { EMPTY_FLIGHT_PLANS } from "@constants/emptyFlightPlans";
import { useFlightPlansList } from "api-hooks/flightPlans";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import {
  reuseFlightPlanSearchClass,
  reuseFlightPlanShellClass,
} from "../../reuseFlightPlanChrome";

export default function Step1() {
  const { openFilter, filterTerm, setFilterTerm, setOpenFilter } =
    useReuseFlightPlan();
  const { withLog, content } = useWizardButtons("First step");

  const { user } = useAuth();
  const { data, isPending } = useFlightPlansList({
    regioId: user.role,
    userId: user.user_id,
  });

  const plans = data ?? EMPTY_FLIGHT_PLANS;

  const filteredPlans = useMemo(() => {
    const term = filterTerm.toLowerCase();
    return plans.filter((plan) => {
      const name = plan.vluchtnummer.toLowerCase();
      return !name.includes("shape") && name.includes(term);
    });
  }, [plans, filterTerm]);

  if (openFilter) {
    return <div className="h-full"><Filter plans={plans} /></div>;
  }

  return (
    <div className={reuseFlightPlanShellClass}>
      <div className="shrink-0 border-b border-shell-border bg-white px-3 pb-1.5 pt-2">
        <div className="flex items-center gap-1.5">
          <label className={reuseFlightPlanSearchClass}>
            <FiSearch aria-hidden className="shrink-0 text-shell-caption" />
            <input
              type="search"
              aria-label="Filter resultaten"
              placeholder="Filter resultaten"
              value={filterTerm}
              onChange={(event) => setFilterTerm(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </label>
          <button
            type="button"
            title={content.common.kaartfilter}
            aria-label={content.common.kaartfilter}
            className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-shell-control-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={withLog("User clicked 'Filter' button", () =>
              setOpenFilter(true)
            )}
          >
            <FiFilter aria-hidden />
          </button>
        </div>
        <p role="status" className="mt-1.5 text-right text-sm leading-[22px] tabular-nums text-shell-label">
          {isPending
            ? "Vluchtplannen laden…"
            : `${filteredPlans.length} ${filteredPlans.length === 1 ? "resultaat" : "resultaten"}`}
        </p>
      </div>
      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        {isPending ? <Loading /> : filteredPlans.map((plan) => (
          <SinglePlan key={plan.id} plan={plan} />
        ))}
      </div>
      <Buttons />
    </div>
  );
}
