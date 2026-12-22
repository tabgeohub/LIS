import { Field } from "formik";

export default function SelectFormik({
  label,
  name,
  required = false,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-shell-label" htmlFor={name}>
        {label}
      </label>

      <div>
        <Field
          name={name}
          id={name}
          as="select"
          required={required}
          placeholder={label}
          className="inputClass !w-full !text-sm"
        >
          {options.map((option) => (
            <option
              key={option.value}
              className="cursor-pointer"
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </Field>
      </div>
    </div>
  );
}
