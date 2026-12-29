import type { ReactNode } from "react";

export const filterFieldClass = "block w-full min-w-0 space-y-1 text-sm font-medium text-shell-label";
export const filterControlClass = "inputClass !w-full !text-sm";

export function FilterCard({ children }: { children: ReactNode }) {
  return <div className="space-y-4 rounded-card border border-shell-border bg-white p-4">{children}</div>;
}

export function FilterActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap justify-end gap-2 pt-1">{children}</div>;
}

export function FilterDateField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={filterFieldClass}>
      <span>{label}</span>
      <input className={filterControlClass} type="date" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function FilterPeriodFields({ period, onPeriodChange, dateFrom, onDateFromChange, dateTo, onDateToChange, labels }: {
  period: string;
  onPeriodChange: (value: string) => void;
  dateFrom: string;
  onDateFromChange: (value: string) => void;
  dateTo: string;
  onDateToChange: (value: string) => void;
  labels: { period: string; all: string; lastFourWeeks: string; custom: string; from: string; to: string };
}) {
  return (
    <>
      <label className={filterFieldClass}>
        <span>{labels.period}:</span>
        <select aria-label={`${labels.period}:`} className={filterControlClass} value={period} onChange={(event) => onPeriodChange(event.target.value)}>
          <option value="alle">{labels.all}</option>
          <option value="Laatste 4 weken">{labels.lastFourWeeks}</option>
          <option value="Periodoe van-tot">{labels.custom}</option>
        </select>
      </label>
      {period === "Periodoe van-tot" && (
        <>
          <FilterDateField label={labels.from} value={dateFrom} onChange={onDateFromChange} />
          <FilterDateField label={labels.to} value={dateTo} onChange={onDateToChange} />
        </>
      )}
    </>
  );
}
