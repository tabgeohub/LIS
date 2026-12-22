import { FiFilter, FiSearch } from "react-icons/fi";
import SinglePlan from "./SinglePlan";
import Buttons from "./Buttons";
import ViewPlanPanel from "../../ViewPlanPanel";
import { useViewPlanState } from "../../useViewPlanState";
import { useContent } from "hooks/useContent";

export default function Step1({ handleCancel, setVluchtnummer }: {
  handleCancel: () => void;
  setVluchtnummer: (value: string) => void;
}) {
  const { setFilterInput, filterInput, filteredPlans, setOpenFilter } =
    useViewPlanState();
  const { common } = useContent();

  return (
    <ViewPlanPanel
      filter={
        <div className="flex items-center gap-1.5">
          <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-slate-300 px-2 focus-within:border-primary">
            <FiSearch className="shrink-0 text-slate-500" aria-hidden />
            <input
              type="search"
              aria-label="Filter vluchtplannen"
              placeholder="Filter vluchtplannen"
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </label>
          <button
            type="button"
            title={common.kaartfilter}
            aria-label={common.kaartfilter}
            className="grid size-9 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
            onClick={() => setOpenFilter(true)}
          >
            <FiFilter aria-hidden />
          </button>
        </div>
      }
      footer={<Buttons handleCancel={handleCancel} setVluchtnummer={setVluchtnummer} />}
    >
      <div role="status" className="px-3 pt-2 text-sm leading-[22px] tabular-nums text-shell-label">
        {filteredPlans?.length ?? 0} vluchtplannen
      </div>
      {filteredPlans?.length ? (
        <div className="flight-plan-list">
          {filteredPlans.map((plan) => <SinglePlan key={plan.id} plan={plan} />)}
        </div>
      ) : <p className="p-4 text-center text-sm text-slate-500">Er zijn geen vluchtplannen om te bekijken.</p>}
    </ViewPlanPanel>
  );
}
