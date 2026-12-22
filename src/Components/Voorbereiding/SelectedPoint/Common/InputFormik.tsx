import { Field } from "formik";

export default function InputFormik({
  label,
  name,
  required = false,
  type = "text",
  disabled = false,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  disabled?: boolean;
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
          as={type === "textarea" ? "textarea" : "input"}
          type={type === "textarea" ? undefined : type}
          required={required}
          disabled={disabled}
          placeholder={label}
          className="inputClass !w-full !text-sm"
        />
      </div>
    </div>
  );
}
