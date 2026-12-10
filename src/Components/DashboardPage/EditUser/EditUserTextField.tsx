export function EditUserTextField(props: {
  id: string;
  label: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="labelClass mb-1">
        {props.label}
      </label>
      <input
        type={props.type ?? "text"}
        id={props.id}
        name={props.id}
        value={props.value}
        onChange={props.onChange}
        disabled={props.disabled}
        className="inputClass"
        placeholder={props.label}
      />
    </div>
  );
}
