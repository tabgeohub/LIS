import { useId } from "react";
import { classNames } from "helpers/dom/classNames";

export type SelectCompProps = {
  label: string;
  value: string;
  setValue: (value: string) => void;
  options: { label: string; value: string }[];
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  selectClassName?: string;
  stacked?: boolean;
};

export default function SelectComp({
  label,
  value,
  setValue,
  options,
  required = false,
  disabled = false,
  containerClassName = "w-full",
  selectClassName = "",
  stacked = false,
}: SelectCompProps) {
  const fieldId = useId();
  const mark = required ? (
    <span className="text-text-disabled"> *</span>
  ) : null;

  return (
    <div
      className={classNames(
        stacked
          ? "flex min-w-0 w-full flex-col items-stretch gap-1"
          : "grid grid-cols-6 items-center gap-x-2",
        containerClassName
      )}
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

      <select
        className={classNames(
          stacked ? "inputClass !min-h-10 w-full" : "inputClass col-span-4",
          selectClassName,
          value === "" ? "font-normal text-text-disabled" : "font-semibold text-text"
        )}
        id={stacked ? fieldId : ""}
        name=""
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
      >
        {options.map((option) => (
          <option
            key={option.value}
            className="cursor-pointer text-text"
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
