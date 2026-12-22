import DatePicker from "react-datepicker";
import { useId } from "react";

const datePickerInputFocus =
  "focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0D2E73]";

const dateFieldWhiteBase = "bg-white";

const labelClass =
  "flex shrink-0 items-center bg-shell-ribbon px-3 text-sm font-medium text-shell-label";

export default function TimesliderDateField({
  variant,
  label,
  selected,
  onChange,
}: {
  variant: "from" | "to";
  label: string;
  selected: Date;
  onChange: (date: Date | null) => void;
}) {
  const labelId = useId();
  const popperPlacement = variant === "from" ? "bottom-start" : "bottom-end";
  const inputClassName =
    variant === "from"
      ? `!border-0 !shadow-none !rounded-none !rounded-r-control bg-transparent py-2 px-3 w-[132px] !text-sm font-medium text-text cursor-pointer ${datePickerInputFocus}`
      : `!border-0 !shadow-none !rounded-none !rounded-l-control bg-transparent py-2 px-3 w-[132px] !text-sm font-medium text-text cursor-pointer ${datePickerInputFocus}`;

  if (variant === "from") {
    return (
      <div className="flex shrink-0 rounded-control border border-shell-border bg-white">
        <span id={labelId} className={`${labelClass} border-r border-shell-border`}>{label}</span>
        <div className={`flex min-w-0 items-stretch ${dateFieldWhiteBase}`}>
          <DatePicker
            selected={selected}
            ariaLabelledBy={labelId}
            onChange={onChange}
            dateFormat="dd/MM/yyyy"
            wrapperClassName="timeslider-datepicker-wrapper"
            calendarClassName="timeslider-datepicker-calendar"
            popperClassName="timeslider-datepicker-popper"
            popperPlacement={popperPlacement}
            className={inputClassName}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex shrink-0 rounded-control border border-shell-border bg-white">
      <div className={`flex min-w-0 items-stretch ${dateFieldWhiteBase}`}>
        <DatePicker
          selected={selected}
          ariaLabelledBy={labelId}
          onChange={onChange}
          dateFormat="dd/MM/yyyy"
          wrapperClassName="timeslider-datepicker-wrapper"
          calendarClassName="timeslider-datepicker-calendar"
          popperClassName="timeslider-datepicker-popper"
          popperPlacement={popperPlacement}
          className={inputClassName}
        />
      </div>
      <span id={labelId} className={`${labelClass} border-l border-shell-border`}>{label}</span>
    </div>
  );
}
