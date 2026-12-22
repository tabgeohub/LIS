import type { InputCompProps } from "Components/Common/FormComponents/InputComp";
import { filterControlClass, filterFieldClass } from "Components/Common/FilterPanelChrome";

type FilterInputProps = Omit<InputCompProps, "nativeDate" | "min"> & {
  minToday?: boolean;
  setValue: (value: string) => void;
};

export function FilterInput({
  minToday = true,
  label,
  value,
  setValue,
  type = "text",
  disabled = false,
  required = false,
}: FilterInputProps) {
  const today = minToday ? new Date().toISOString().split("T")[0] : "";

  return (
    <label className={filterFieldClass}>
      <span>{label}{required && " *"}</span>
      <input className={filterControlClass} type={type} value={value} disabled={disabled} required={required}
        min={type === "date" ? today : undefined} onChange={(event) => setValue(event.target.value)} />
    </label>
  );
}
