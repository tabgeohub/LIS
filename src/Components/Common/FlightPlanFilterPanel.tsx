import { useFilterPlans } from "hooks/filters/useFilterPlans";
import type { PeriodType } from "hooks/filters/usePlansFilterStore";
import { useContent } from "hooks/useContent";
import type { FlightPlanType } from "Types";
import { FilterActions, FilterCard, FilterPeriodFields } from "./FilterPanelChrome";

type FlightPlanFilterPanelProps = {
  plans: FlightPlanType[];
  filterText: string;
  dateFrom: string;
  setDateFrom: (value: string) => void;
  dateTo: string;
  setDateTo: (value: string) => void;
  periodFilter: PeriodType;
  setPeriodFilter: (value: PeriodType) => void;
  setOpenFilter: (value: boolean) => void;
  setFilteredPlans: (value: FlightPlanType[]) => void;
};

export default function FlightPlanFilterPanel(props: FlightPlanFilterPanelProps) {
  const filterPlans = useFilterPlans();
  const content = useContent();

  const applyFilter = () => {
    props.setOpenFilter(false);
    filterPlans({
      setFilteredPlans: props.setFilteredPlans,
      plans: props.plans,
      filterText: props.filterText,
      dateFrom: props.dateFrom,
      dateTo: props.dateTo,
      periodFilter: props.periodFilter,
    });
  };

  const labels = content.common.filterSection;
  return (
    <div className="space-y-3 p-3">
      <FilterCard>
        <FilterPeriodFields
          period={props.periodFilter}
          onPeriodChange={(value) => props.setPeriodFilter(value as PeriodType)}
          dateFrom={props.dateFrom}
          onDateFromChange={props.setDateFrom}
          dateTo={props.dateTo}
          onDateToChange={props.setDateTo}
          labels={{ period: labels.periode, all: labels.Alle, lastFourWeeks: labels.Laatste4weken, custom: labels.PeriodeVanTot, from: labels.Periodevan, to: labels.Periodetot }}
        />
      </FilterCard>
      <FilterActions>
        <button type="button" onClick={applyFilter} className="primary-button">{content.common.filteren}</button>
        <button type="button" onClick={() => props.setOpenFilter(false)} className="secondary-button">{content.common.annuleren}</button>
      </FilterActions>
    </div>
  );
}
