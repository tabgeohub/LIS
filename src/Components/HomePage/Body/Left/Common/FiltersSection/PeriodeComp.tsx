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
    <fieldset className="space-y-3 rounded-lg border border-shell-border bg-white p-4">
      <legend className="px-1 text-sm font-semibold text-shell-label">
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
