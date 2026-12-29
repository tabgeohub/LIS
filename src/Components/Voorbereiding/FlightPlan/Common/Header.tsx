import { FiFilter, FiSearch } from "react-icons/fi";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import type { Category } from "./filterFeatures";

const categories = [
  ["all", "Alle"],
  ["point", "Punten"],
  ["line", "Lijnen"],
  ["polygon", "Vlakken"],
] as const;

type Props = {
  herhalen: boolean;
  filterText: string;
  setFilterText: (value: string) => void;
  counts: Record<Category, number>;
  category: Category;
  setCategory: (value: Category) => void;
  openFilter: () => void;
  /** Overrides default Vluchtplan-aanmaken help text (e.g. Vluchten-template). */
  helpText?: string;
  showFilter?: boolean;
};

export default function Header(props: Props) {
  const content = useContent();
  const steps = content.voorbereiding.vluchtAanmaken;
  usePanelHelp(
    props.helpText ?? (props.herhalen ? steps.step2.text : steps.step3.text)
  );

  return (
    <>
      <div className="flex items-center gap-1.5">
        <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-control border border-shell-border px-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25">
          <FiSearch aria-hidden className="shrink-0 text-shell-caption" />
          <input
            type="search"
            aria-label="Filter resultaten"
            placeholder="Filter resultaten"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            value={props.filterText}
            onChange={(event) => props.setFilterText(event.target.value)}
          />
        </label>
        {props.showFilter !== false && (
          <button
            type="button"
            className="grid size-9 shrink-0 place-items-center rounded-control text-shell-label hover:bg-shell-control-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label={content.common.filteren}
            title={content.common.filteren}
            onClick={props.openFilter}
          >
            <FiFilter aria-hidden />
          </button>
        )}
      </div>
      <div role="group" aria-label="Filter op type" className="mt-2 flex flex-wrap gap-1">
        {categories.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={props.category === id}
            onClick={() => props.setCategory(id)}
            className="flex min-h-9 grow items-center justify-center gap-1 rounded-control px-1.5 text-sm font-medium text-shell-label hover:bg-shell-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:bg-shell-selected aria-pressed:text-shell-selected-text"
          >
            {label} <span className="tabular-nums">{props.counts[id]}</span>
          </button>
        ))}
      </div>
    </>
  );
}
