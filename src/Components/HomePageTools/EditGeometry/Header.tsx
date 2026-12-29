import { FiFilter, FiSearch } from "react-icons/fi";
import { useGeometriesStore } from "hooks/features";
import { useContent } from "hooks/useContent";

export default function Header({
  setFilterTerm,
  onOpenFilter,
  resultCount,
}: {
  setFilterTerm: (value: string) => void;
  onOpenFilter: () => void;
  resultCount: number;
}) {
  const { dbGeometries } = useGeometriesStore();
  const { common } = useContent();

  return (
    <div className="shrink-0 border-b border-border px-3 pt-3">
      <div className="flex items-center gap-1.5">
        <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-control border border-border px-2 focus-within:border-primary">
          <FiSearch className="shrink-0 text-text-muted" aria-hidden />
          <input
            type="search"
            aria-label="Filter resultaten"
            placeholder="Filter resultaten"
            onChange={(e) => setFilterTerm(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <button
          type="button"
          title={common.kaartfilter}
          aria-label={common.kaartfilter}
          className="grid size-9 place-items-center rounded-control text-text-muted hover:bg-primary-muted hover:text-primary"
          onClick={onOpenFilter}
        >
          <FiFilter aria-hidden />
        </button>
      </div>
      <p role="status" className="min-h-9 py-1.5 text-sm text-shell-label">
        {resultCount} van {dbGeometries.length} geometrie
        {dbGeometries.length !== 1 ? "ën" : ""}
      </p>
    </div>
  );
}
