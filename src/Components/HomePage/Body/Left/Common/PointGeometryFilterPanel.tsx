import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useFilterGeometries } from "hooks/filters/useFilterGeometries";
import { useFilterPoints } from "hooks/filters/useFilterPoints";
import {
  type PeriodType,
  usePointsFilterStore,
} from "hooks/filters/usePointsFilterStore";
import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import SelectComp from "Components/Common/FormComponents/SelectComp";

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
}: {
  setOpenFilter: (value: boolean) => void;
  setFilteredPoints: (value: EnrichedPointType[]) => void;
  setFilteredGeometries?: (value: Geometry[]) => void;
  /** Pass `null` to ignore recurring/non-recurring when filtering points. */
  herhalen: boolean | null;
  labels: PointGeometryFilterLabels;
  closeBeforeFilter?: boolean;
}) {
  const activities = useConstSelectOptions("activiteiten");
  const filterPoints = useFilterPoints();
  const filterGeometries = useFilterGeometries();
  const store = usePointsFilterStore();

  function applyFilter() {
    if (closeBeforeFilter) setOpenFilter(false);
    filterPoints(herhalen, setFilteredPoints);
    if (setFilteredGeometries) {
      filterGeometries(herhalen, setFilteredGeometries);
    }
    if (!closeBeforeFilter) setOpenFilter(false);
  }

  return (
    <div className="flex flex-col gap-y-2">
      <SelectComp
        label={labels.activity}
        value={store.activityFilter}
        setValue={store.setActivityFilter}
        options={activities}
      />
      <SelectComp
        label="Periode"
        value={store.periodFilter}
        setValue={(value) => store.setPeriodFilter(value as PeriodType)}
        options={[
          { label: labels.all, value: "Alle" },
          { label: labels.lastFourWeeks, value: "Laatste 4 weken" },
          { label: labels.customPeriod, value: "Periodoe van-tot" },
        ]}
      />

      {store.periodFilter === "Periodoe van-tot" && (
        <>
          <DateFilterInput
            label={labels.dateFrom}
            value={store.dateFrom}
            setValue={store.setDateFrom}
          />
          <DateFilterInput
            label={labels.dateTo}
            value={store.dateTo}
            setValue={store.setDateTo}
          />
        </>
      )}

      <div className="mt-6 flex justify-end gap-x-1 text-[12px]">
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
      </div>
    </div>
  );
}

function DateFilterInput({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-6 gap-x-2 items-center">
      <p className="col-span-2 labelClass">{label}</p>
      <input
        className="inputClass col-span-4 !w-[75%]"
        type="date"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}
