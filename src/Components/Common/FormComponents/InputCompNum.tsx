export function InputCompNum({
  label,
  value,
  setValue,
  required = false,
  type = "number",
  disabled = false,
}: {
  label: string;
  value: number;
  setValue: (value: number) => void;
  required?: boolean;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-6 items-center gap-x-2">
      <p className="labelClass col-span-2">
        {label}
        {required && <span className="text-text-disabled"> *</span>}
      </p>

      {type === "number" && (
        <input
          disabled={disabled}
          value={value || ""}
          onChange={(e) => setValue(Number(e.target.value))}
          type="number"
          className="inputClass col-span-4"
        />
      )}
    </div>
  );
}
