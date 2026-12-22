import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useFilterGeometries } from "hooks/filters/useFilterGeometries";
import { useFilterPoints } from "hooks/filters/useFilterPoints";
import {
  type PeriodType,
  usePointsFilterStore,
} from "hooks/filters/usePointsFilterStore";
import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import { FilterActions, FilterCard, FilterDateField, filterControlClass, filterFieldClass } from "Components/Common/FilterPanelChrome";

export type PointGeometryFilterLabels = {
  activity: string;
  all: string;
  lastFourWeeks: string;
  customPeriod: string;
  dateFrom: string;
  dateTo: string;
  apply: string;
  cancel: string;
};

export default function PointGeometryFilterPanel({
  setOpenFilter,
  setFilteredPoints,
  setFilteredGeometries,
  herhalen,
  labels,
  closeBeforeFilter = false,
  sourcePoints,
}: {
  setOpenFilter: (value: boolean) => void;
  setFilteredPoints: (value: EnrichedPointType[]) => void;
  setFilteredGeometries?: (value: Geometry[]) => void;
  /** Pass `null` to ignore recurring/non-recurring when filtering points. */
  herhalen: boolean | null;
  labels: PointGeometryFilterLabels;
  closeBeforeFilter?: boolean;
  /** Filter this list instead of the global points catalog. */
  sourcePoints?: EnrichedPointType[];
}) {
  const activities = useConstSelectOptions("activiteiten");
  const filterPoints = useFilterPoints();
  const filterGeometries = useFilterGeometries();
  const store = usePointsFilterStore();

  function applyFilter() {
    if (closeBeforeFilter) setOpenFilter(false);
    filterPoints(herhalen, setFilteredPoints, sourcePoints);
    if (setFilteredGeometries) {
      filterGeometries(herhalen, setFilteredGeometries);
    }
    if (!closeBeforeFilter) setOpenFilter(false);
  }

  return (
    <div className="space-y-3">
      <FilterCard>
      <label className={filterFieldClass}>
        <span>{labels.activity}</span>
        <select aria-label={labels.activity} className={filterControlClass} value={store.activityFilter} onChange={(event) => store.setActivityFilter(event.target.value)}>
          {activities.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <label className={filterFieldClass}>
        <span>Periode</span>
        <select aria-label="Periode" className={filterControlClass} value={store.periodFilter} onChange={(event) => store.setPeriodFilter(event.target.value as PeriodType)}>
          <option value="Alle">{labels.all}</option>
          <option value="Laatste 4 weken">{labels.lastFourWeeks}</option>
          <option value="Periodoe van-tot">{labels.customPeriod}</option>
        </select>
      </label>

      {store.periodFilter === "Periodoe van-tot" && (
        <>
          <FilterDateField
            label={labels.dateFrom}
            value={store.dateFrom}
            onChange={store.setDateFrom}
          />
          <FilterDateField
            label={labels.dateTo}
            value={store.dateTo}
            onChange={store.setDateTo}
          />
        </>
      )}

      </FilterCard>
      <FilterActions>
        <button type="button" onClick={applyFilter} className="primary-button">
          {labels.apply}
        </button>
        <button
          type="button"
          onClick={() => setOpenFilter(false)}
          className="quiet-button"
        >
          {labels.cancel}
        </button>
      </FilterActions>
    </div>
  );
}
