import { FiFilter, FiSearch } from "react-icons/fi";
import { useDeletePointState } from "../../state/useDeletePointState";
import { usePointsStore } from "hooks/features";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";

export default function Header({ setFilterTerm, count }: {
  setFilterTerm: (value: string) => void;
  count: number;
}) {
  const { points } = usePointsStore();
  const { selectedPoints, setSelectedPoints, setMainStep } = useDeletePointState();
  const { content, withLog } = useWizardButtons("Main step");
  const list = content.tools.aandachtspuntenVerwijderen.pointsList;
  usePanelHelp(list.header.replace("{pointsLength}", String(points.length)));

  return (
    <div className="shrink-0 border-b border-slate-200 px-3 pt-3">
      <div className="flex items-center gap-1.5">
        <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-slate-300 px-2 focus-within:border-blue-600">
          <FiSearch className="shrink-0 text-slate-500" aria-hidden />
          <input type="search" aria-label="Filter resultaten" placeholder="Filter resultaten"
            onChange={(e) => setFilterTerm(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
        </label>
        <button type="button" title={content.common.kaartfilter} aria-label={content.common.kaartfilter}
          className="grid size-9 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
          onClick={withLog("User clicked 'Filter' button", () => setMainStep("filter"))}>
          <FiFilter aria-hidden />
        </button>
      </div>
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 text-xs text-slate-500">
        <span role="status">{count} {count === 1 ? "resultaat" : "resultaten"}</span>
        {selectedPoints.length > 0 && (
          <button type="button" className="min-h-8 text-blue-700 hover:underline" onClick={() => setSelectedPoints([])}>
            {list.selecteerGeen}
          </button>
        )}
      </div>
    </div>
  );
}
