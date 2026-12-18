import { FilterInput } from "./FilterInput";

export default function PeriodeComp({
  van,
  setVan,
  tot,
  setTot,
}: {
  van: string;
  setVan: (value: string) => void;
  tot: string;
  setTot: (value: string) => void;
}) {
  return (
    <fieldset className="space-y-lis-row rounded-control border border-border bg-surface px-lis-section py-lis-section">
      <legend className="px-1 text-xs font-semibold tracking-wide text-text-muted">
        Periode
      </legend>
      <FilterInput
        minToday={false}
        label="Van"
        value={van}
        setValue={setVan}
        type="date"
        inputClassName="w-full"
      />
      <FilterInput
        minToday={false}
        label="Tot"
        value={tot}
        setValue={setTot}
        type="date"
        inputClassName="w-full"
      />
    </fieldset>
  );
}
