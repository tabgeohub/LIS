import { useId, useState } from "react";
import { TbBorderOuter } from "react-icons/tb";
import {
  BUFFER_DISTANCE_ERROR,
  isValidBufferDistance,
  parseBufferDistanceInput,
} from "./bufferDistance";
import {
  bufferOptionsBodyClass,
  bufferOptionsCardClass,
  bufferOptionsDangerActionClass,
  bufferOptionsErrorClass,
  bufferOptionsFieldBlockClass,
  bufferOptionsFieldClass,
  bufferOptionsFooterClass,
  bufferOptionsHeaderRowClass,
  bufferOptionsHeadingClass,
  bufferOptionsIconTileClass,
  bufferOptionsLabelClass,
  bufferOptionsPrimaryActionClass,
  bufferOptionsSecondaryActionClass,
  bufferOptionsShellClass,
  bufferOptionsSketchNoteClass,
  bufferOptionsSketchRowClass,
} from "./bufferOptionsChrome";
import {
  BUFFER_UNIT_OPTIONS,
  type BufferUnitOptionValue,
} from "./bufferUnitOptions";

export type BufferOptionsFormProps = {
  distance: number;
  setDistance: (value: number) => void;
  unit: BufferUnitOptionValue;
  setUnit: (value: BufferUnitOptionValue) => void;
  onClear: () => void;
  onCancel: () => void;
  onBuffer: () => void;
};

export function BufferOptionsForm({
  distance,
  setDistance,
  unit,
  setUnit,
  onClear,
  onCancel,
  onBuffer,
}: BufferOptionsFormProps) {
  const distanceId = useId();
  const unitId = useId();
  const errorId = useId();
  const sketchNoteId = useId();
  const [distanceError, setDistanceError] = useState<string | null>(null);

  const submitBuffer = () => {
    if (!isValidBufferDistance(distance)) {
      setDistanceError(BUFFER_DISTANCE_ERROR);
      return;
    }
    setDistanceError(null);
    onBuffer();
  };

  return (
    <div className={bufferOptionsShellClass}>
      <div className={bufferOptionsBodyClass}>
        <div className={bufferOptionsCardClass}>
          <div className={bufferOptionsHeaderRowClass}>
            <span className={bufferOptionsIconTileClass} aria-hidden>
              <TbBorderOuter className="size-6" />
            </span>
            <h2 className={bufferOptionsHeadingClass}>Bufferopties</h2>
          </div>

          <div className={bufferOptionsFieldBlockClass}>
            <label htmlFor={distanceId} className={bufferOptionsLabelClass}>
              Afstand
            </label>
            <input
              id={distanceId}
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={Number.isFinite(distance) ? distance : ""}
              onChange={(event) => {
                setDistance(parseBufferDistanceInput(event.target.value));
                if (distanceError) setDistanceError(null);
              }}
              className={bufferOptionsFieldClass}
              aria-invalid={distanceError ? true : undefined}
              aria-describedby={distanceError ? errorId : undefined}
            />
            {distanceError && (
              <p id={errorId} role="alert" className={bufferOptionsErrorClass}>
                {distanceError}
              </p>
            )}
          </div>

          <div className={bufferOptionsFieldBlockClass}>
            <label htmlFor={unitId} className={bufferOptionsLabelClass}>
              Eenheden
            </label>
            <select
              id={unitId}
              value={unit}
              onChange={(event) =>
                setUnit(event.target.value as BufferUnitOptionValue)
              }
              className={bufferOptionsFieldClass}
            >
              {BUFFER_UNIT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={bufferOptionsSketchRowClass}>
              <input
                type="checkbox"
                className="checkboxClass"
                checked={false}
                disabled
                aria-describedby={sketchNoteId}
              />
              <span className={bufferOptionsLabelClass}>
                Opslaan in schetslaag
              </span>
            </label>
            <p id={sketchNoteId} className={bufferOptionsSketchNoteClass}>
              Deze optie heeft nu geen effect. De buffer wordt alleen op de
              kaart getekend.
            </p>
          </div>
        </div>
      </div>

      <div className={bufferOptionsFooterClass}>
        <button
          type="button"
          onClick={onClear}
          className={bufferOptionsDangerActionClass}
        >
          Verwijderen
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={bufferOptionsSecondaryActionClass}
        >
          Annuleren
        </button>
        <button
          type="button"
          onClick={submitBuffer}
          className={bufferOptionsPrimaryActionClass}
        >
          Doorgaan
        </button>
      </div>
    </div>
  );
}
