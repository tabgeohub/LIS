import { useContent } from "hooks/useContent";
import { EXPORT_IMAGE_FORMATS } from "./exportFormats";
import { FiMap } from "react-icons/fi";

export default function Step1({
  setValue,
  value,
  setInclusief,
  inclusief,
  exportMap,
}: {
  setValue: (value: string) => void;
  value: string;
  setInclusief: (value: boolean) => void;
  inclusief: boolean;
  exportMap: () => void;
}) {
  const content = useContent();
  const modal = content.tools.exporteer.modal;

  return (
    <>
      <div className="space-y-4 rounded-lg border border-border bg-white p-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary">
            <FiMap className="size-5" aria-hidden />
          </span>
          <span className="text-sm font-semibold text-shell-text">{modal.title}</span>
        </div>

        <label htmlFor="map-export-format" className="block text-sm font-medium text-shell-label">
          {modal.text}
        </label>
        <select
          id="map-export-format"
          className="inputClass"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label={modal.text}
        >
          {EXPORT_IMAGE_FORMATS.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <input
            checked={inclusief}
            onChange={(e) => setInclusief(e.target.checked)}
            type="checkbox"
            id="inclusief"
            className="checkboxClass"
          />

          <label htmlFor="inclusief" className="cursor-pointer text-sm font-medium text-shell-label">
            {modal.inclusiefGeoreferentie}
          </label>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button type="button" className="primary-button" onClick={exportMap}>
          {modal.afbeeldingAanmaken}
        </button>
      </div>
    </>
  );
}
