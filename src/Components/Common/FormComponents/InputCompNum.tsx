import { useId } from "react";

export function InputCompNum({
  label,
  value,
  setValue,
  required = false,
  type = "number",
  disabled = false,
  stacked = false,
}: {
  label: string;
  value: number;
  setValue: (value: number) => void;
  required?: boolean;
  type?: string;
  disabled?: boolean;
  stacked?: boolean;
}) {
  const fieldId = useId();
  const mark = required ? (
    <span className="text-text-disabled"> *</span>
  ) : null;

  return (
    <div
      className={
        stacked
          ? "flex min-w-0 w-full flex-col items-stretch gap-1"
          : "grid grid-cols-6 items-center gap-x-2"
      }
    >
      {stacked ? (
        <label htmlFor={fieldId} className="labelClass">
          {label}
          {mark}
        </label>
      ) : (
        <p className="labelClass col-span-2">
          {label}
          {mark}
        </p>
      )}

      {type === "number" && (
        <input
          id={stacked ? fieldId : undefined}
          disabled={disabled}
          value={value || ""}
          onChange={(e) => setValue(Number(e.target.value))}
          type="number"
          className={
            stacked ? "inputClass !min-h-10 w-full" : "inputClass col-span-4"
          }
        />
      )}
    </div>
  );
}
