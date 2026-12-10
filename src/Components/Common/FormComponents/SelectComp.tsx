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
}: SelectCompProps) {
  return (
    <div
      className={classNames(
        "grid grid-cols-6 items-center gap-x-2",
        containerClassName
      )}
    >
      <p className="labelClass col-span-2">
        {label}
        {required && <span className="text-text-disabled"> *</span>}
      </p>

      <select
        className={classNames(
          "inputClass col-span-4",
          selectClassName,
          value === "" ? "font-normal text-text-disabled" : "font-semibold text-text"
        )}
        name=""
        id=""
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
