export default function CheckBoxComp({
  checked,
  value,
  setValue,
  label,
}: {
  checked: boolean;
  value: boolean;
  setValue: (value: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-x-2">
      <input
        checked={checked}
        onChange={() => setValue(!value)}
        type="checkbox"
        className="checkboxClass"
        id={label}
      />
      <label htmlFor={label} className="labelClass cursor-pointer">
        {label}
      </label>
    </div>
  );
}
