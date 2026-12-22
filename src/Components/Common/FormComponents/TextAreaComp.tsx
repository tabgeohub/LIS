import { useId } from "react";

export default function TextAreaComp({
  value,
  setValue,
  label,
  stacked = false,
}: {
  value: string;
  setValue: (value: string) => void;
  label: string;
  stacked?: boolean;
}) {
  const fieldId = useId();

  if (stacked) {
    return (
      <div className="flex min-w-0 w-full flex-col items-stretch gap-1">
        <label htmlFor={fieldId} className="labelClass">
          {label}
        </label>
        <textarea
          id={fieldId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="inputClass !min-h-[5.5rem] w-full resize-y pl-2"
          rows={4}
        />
      </div>
    );
  }

  return (
    <>
      <p className="labelClass col-span-2 pt-1.5">{label}</p>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="inputClass col-span-4 !min-h-[5.5rem] !w-[80%] resize-y pl-2"
        rows={4}
      />
    </>
  );
}
