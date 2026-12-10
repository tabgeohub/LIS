export default function TextAreaComp({
  value,
  setValue,
  label,
}: {
  value: string;
  setValue: (value: string) => void;
  label: string;
}) {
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
