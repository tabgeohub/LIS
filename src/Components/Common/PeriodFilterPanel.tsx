import { useContent } from "hooks/useContent";
import { useFilterPlans } from "hooks/filters/useFilterPlans";
import { FilterActions, FilterCard, FilterPeriodFields } from "./FilterPanelChrome";
import type { PeriodFilterSetters, PeriodFilterValues } from "hooks/zustand/shared/periodFilterState";
import type { PlanListFilterSetters, PlanListFilterValues } from "hooks/zustand/shared/flightPlanFormFields";

export type PeriodFilterStoreSlice<
  T extends { datum: string; vluchtnummer: string },
> = PeriodFilterValues &
  PeriodFilterSetters &
  Pick<PlanListFilterValues, "filterTerm"> &
  Pick<PlanListFilterSetters, "setOpenFilter"> & {
    filteredPlans: T[];
    setFilteredPlans: (value: T[]) => void;
  };

export default function PeriodFilterPanel<
  T extends { datum: string; vluchtnummer: string },
>({
  store,
}: {
  store: PeriodFilterStoreSlice<T>;
}) {
  const {
    periode,
    setPeriode,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    setOpenFilter,
    filteredPlans,
    setFilteredPlans,
    filterTerm,
  } = store;

  const filterPlans = useFilterPlans();
  const content = useContent();

  const labels = content.common.filterSection;
  return (
    <div className="space-y-3 p-3">
      <FilterCard>
        <FilterPeriodFields
          period={periode}
          onPeriodChange={setPeriode}
          dateFrom={dateFrom}
          onDateFromChange={setDateFrom}
          dateTo={dateTo}
          onDateToChange={setDateTo}
          labels={{ period: labels.periode, all: labels.Alle, lastFourWeeks: labels.Laatste4weken, custom: labels.PeriodeVanTot, from: labels.Periodevan, to: labels.Periodetot }}
        />
      </FilterCard>
      <FilterActions>
        <button type="button" className="primary-button" onClick={() => {
          setOpenFilter(false);
          filterPlans({ setFilteredPlans, plans: filteredPlans, filterText: filterTerm, dateFrom, dateTo, periodFilter: periode });
        }}>{content.common.filteren}</button>
        <button type="button" className="secondary-button" onClick={() => setOpenFilter(false)}>{content.common.annuleren}</button>
      </FilterActions>
    </div>
  );
}
