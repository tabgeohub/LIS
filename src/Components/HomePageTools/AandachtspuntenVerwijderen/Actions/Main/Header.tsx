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
    <div className="shrink-0 border-b border-border px-3 pt-3">
      <div className="flex items-center gap-1.5">
        <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-control border border-border px-2 focus-within:border-primary">
          <FiSearch className="shrink-0 text-text-muted" aria-hidden />
          <input type="search" aria-label="Filter resultaten" placeholder="Filter resultaten"
            onChange={(e) => setFilterTerm(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
        </label>
        <button type="button" title={content.common.kaartfilter} aria-label={content.common.kaartfilter}
          className="grid size-9 place-items-center rounded-control text-text-muted hover:bg-primary-muted hover:text-primary"
          onClick={withLog("User clicked 'Filter' button", () => setMainStep("filter"))}>
          <FiFilter aria-hidden />
        </button>
      </div>
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 text-sm text-text-muted">
        <span role="status" className="tabular-nums">{count} {count === 1 ? "resultaat" : "resultaten"}</span>
        {selectedPoints.length > 0 && (
          <button type="button" className="min-h-9 text-sm text-primary hover:underline" onClick={() => setSelectedPoints([])}>
            {list.selecteerGeen}
          </button>
        )}
      </div>
    </div>
  );
}
