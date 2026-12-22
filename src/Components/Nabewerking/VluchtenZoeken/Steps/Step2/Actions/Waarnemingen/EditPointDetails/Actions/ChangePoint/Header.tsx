import { FiFilter, FiSearch } from "react-icons/fi";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useContent } from "hooks/useContent";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import {
  changePointMapFilterButtonClass,
  changePointSearchClass,
  changePointSearchIconClass,
  changePointSearchShellClass,
  changePointSearchWrapClass,
} from "./changePointChrome";

export default function Header({
  filterTerm,
  setFilterTerm,
  onOpenFilter,
  pointCount,
}: {
  filterTerm: string;
  setFilterTerm: (value: string) => void;
  onOpenFilter: () => void;
  pointCount: number;
}) {
  const { common } = useContent();
  const { withLog } = useWizardButtons("Second step - Change point");
  usePanelHelp(
    `Er zijn ${pointCount} aandachtspunten in de lijst. Gebruik Filter resultaten of Kaartfilter om de lijst te beperken.`
  );

  return (
    <div className={changePointSearchWrapClass}>
      <label className={changePointSearchShellClass}>
        <FiSearch aria-hidden className={changePointSearchIconClass} />
        <input
          type="search"
          placeholder="Filter resultaten"
          value={filterTerm}
          onChange={(e) => setFilterTerm(e.target.value)}
          className={changePointSearchClass}
          aria-label="Filter resultaten"
        />
      </label>
      <button
        type="button"
        title={common.kaartfilter}
        aria-label={common.kaartfilter}
        className={changePointMapFilterButtonClass}
        onClick={withLog("User clicked 'Filter' button", onOpenFilter)}
      >
        <FiFilter aria-hidden className={changePointSearchIconClass} />
      </button>
    </div>
  );
}
