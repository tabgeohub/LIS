import { useId } from "react";
import DatePicker from "react-datepicker";
import dayjs from "dayjs";
import { FaRegCalendarAlt } from "react-icons/fa";

import "react-datepicker/dist/react-datepicker.css";

export type InputCompProps = {
  label: string;
  value: string;
  setValue?: (value: string) => void;
  required?: boolean;
  type?: string;
  disabled?: boolean;
  nativeDate?: boolean;
  min?: string;
  inputClassName?: string;
  stacked?: boolean;
};

function TextInputField(props: {
  id?: string;
  value: string;
  setValue?: (value: string) => void;
  inputType: "text" | "number" | "date";
  disabled: boolean;
  inputClassName: string;
  min?: string;
  stacked?: boolean;
}) {
  return (
    <input
      id={props.id}
      value={props.value}
      onChange={(e) => props.setValue?.(e.target.value)}
      type={props.inputType}
      min={props.min}
      className={`${props.stacked ? "inputClass !min-h-10 w-full" : "inputClass col-span-4"} ${props.inputClassName}`}
      disabled={props.disabled}
    />
  );
}

function DatePickerField(props: {
  id?: string;
  value: string;
  setValue?: (value: string) => void;
  disabled: boolean;
  stacked?: boolean;
}) {
  return (
    <div className={props.stacked ? "relative min-w-0 w-full" : "relative col-span-4"}>
      <DatePicker
        id={props.id}
        selected={props.value ? dayjs(props.value).toDate() : null}
        onChange={(date: Date | null) =>
          props.setValue?.(date ? dayjs(date).format("YYYY-MM-DD") : "")
        }
        dateFormat="dd/MM/yyyy"
        placeholderText="dd/mm/jjjj"
        className={`inputClass cursor-pointer pr-9${props.stacked ? " !min-h-10 w-full" : ""}`}
        disabled={props.disabled}
      />

      <FaRegCalendarAlt
        className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-text-muted"
        size={16}
        aria-hidden
      />
    </div>
  );
}

function isTextOrNumberType(type: string): type is "text" | "number" {
  return type === "text" || type === "number";
}

function isNativeDateType(type: string, nativeDate: boolean): boolean {
  return type === "date" && nativeDate;
}

function resolveInputField(
  props: InputCompProps & {
    type: string;
    disabled: boolean;
    nativeDate: boolean;
    inputClassName: string;
    fieldId?: string;
  }
) {
  if (isTextOrNumberType(props.type)) {
    return (
      <TextInputField
        id={props.fieldId}
        value={props.value}
        setValue={props.setValue}
        inputType={props.type}
        disabled={props.disabled}
        inputClassName={props.inputClassName}
        stacked={props.stacked}
      />
    );
  }

  if (isNativeDateType(props.type, props.nativeDate)) {
    return (
      <TextInputField
        id={props.fieldId}
        value={props.value}
        setValue={props.setValue}
        inputType="date"
        disabled={props.disabled}
        inputClassName={props.inputClassName}
        min={props.min}
        stacked={props.stacked}
      />
    );
  }

  if (props.type === "date") {
    return (
      <DatePickerField
        id={props.fieldId}
        value={props.value}
        setValue={props.setValue}
        disabled={props.disabled}
        stacked={props.stacked}
      />
    );
  }

  return null;
}

function FieldLabel(props: {
  htmlFor?: string;
  label: string;
  required: boolean;
  stacked?: boolean;
}) {
  const mark = props.required ? (
    <span className="text-text-disabled"> *</span>
  ) : null;
  if (props.stacked) {
    return (
      <label htmlFor={props.htmlFor} className="labelClass">
        {props.label}
        {mark}
      </label>
    );
  }
  return (
    <p className="labelClass col-span-2">
      {props.label}
      {mark}
    </p>
  );
}

export default function InputComp({
  label,
  value,
  setValue,
  required = false,
  type = "text",
  disabled = false,
  nativeDate = false,
  min,
  inputClassName = "",
  stacked = false,
}: InputCompProps) {
  const fieldId = useId();

  return (
    <div
      className={
        stacked
          ? "flex min-w-0 w-full flex-col items-stretch gap-1"
          : "grid grid-cols-6 items-center gap-x-2"
      }
    >
      <FieldLabel
        htmlFor={stacked ? fieldId : undefined}
        label={label}
        required={required}
        stacked={stacked}
      />
      {resolveInputField({
        label,
        value,
        setValue,
        type,
        disabled,
        nativeDate,
        min,
        inputClassName,
        stacked,
        fieldId: stacked ? fieldId : undefined,
      })}
    </div>
  );
}
