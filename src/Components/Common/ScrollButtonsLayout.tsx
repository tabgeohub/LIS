import { FiFilter, FiSearch } from "react-icons/fi";
import { classNames } from "helpers/dom/classNames";
import { useContent } from "hooks/useContent";

export default function ScrollButtonsLayout({
  children,
  buttons,
  setFilterTerm,
  onOpenFilter,
  className,
}: {
  children: React.ReactNode;
  buttons: React.ReactNode;
  setFilterTerm?: (value: string) => void;
  onOpenFilter?: () => void;
  className?: string;
}) {
  const { common } = useContent();

  function handleFilter(value: string) {
    if (setFilterTerm) {
      setFilterTerm(value);
    }
  }

  return (
    <div className={classNames("relative flex h-full min-h-0 flex-col", className)}>
      {setFilterTerm && (
        <div className="shrink-0 border-b border-border bg-surface">
          <div className="px-lis-section pb-lis-row pt-lis-row">
            {onOpenFilter ? (
              <div className="flex items-center gap-1.5">
                <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-control border border-shell-border px-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25">
                  <FiSearch aria-hidden className="shrink-0 text-shell-caption" />
                  <input
                    type="search"
                    aria-label="Filter resultaten"
                    placeholder="Filter resultaten"
                    onChange={(e) => handleFilter(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  />
                </label>
                <button
                  type="button"
                  title={common.kaartfilter}
                  aria-label={common.kaartfilter}
                  className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-shell-control-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={onOpenFilter}
                >
                  <FiFilter aria-hidden />
                </button>
              </div>
            ) : (
              <input
                placeholder="Filter resultaten"
                onChange={(e) => handleFilter(e.target.value)}
                className="inputClass !py-1.5"
              />
            )}
          </div>
        </div>
      )}

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-white pb-20">
        {children}
      </div>

      <div className="absolute bottom-0 left-0 flex w-full flex-wrap items-center justify-end gap-x-lis-row gap-y-lis-row border-t border-border bg-white px-lis-section py-lis-row">
        {buttons}
      </div>
    </div>
  );
}
