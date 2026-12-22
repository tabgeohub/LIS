import type { SpatialReference } from "Types";
import {
  addPointCoordinateCardClass,
  addPointCoordinateFieldClass,
  addPointCoordinateLabelClass,
  addPointCoordinatePairClass,
} from "Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome";

type CoordinateFieldsProps = {
  coordinateSystem: SpatialReference;
  setCoordinateSystem: (value: SpatialReference) => void;
  xCoord: number;
  setXCoord: (value: number) => void;
  yCoord: number;
  setYCoord: (value: number) => void;
  longitude: number;
  setLongitude: (value: number) => void;
  latitude: number;
  setLatitude: (value: number) => void;
  labels: {
    coordinateSystem: string;
    coordinates: readonly (string | undefined)[];
    x: string;
    y: string;
    longitude: string;
    latitude: string;
  };
  onCoordinateSystemChange?: (value: SpatialReference) => void;
  onYChange?: (value: number) => void;
};

function NumberField(props: {
  label: string;
  value: number;
  setValue: (value: number) => void;
}) {
  return (
    <label className="min-w-0 space-y-1">
      <span className={addPointCoordinateLabelClass}>{props.label}</span>
      <input
        className={addPointCoordinateFieldClass}
        type="number"
        value={props.value}
        onChange={(event) => props.setValue(Number(event.target.value))}
      />
    </label>
  );
}

export default function CoordinateFields(props: CoordinateFieldsProps) {
  return (
    <div className={addPointCoordinateCardClass}>
      <label className="block min-w-0 space-y-1">
        <span className={addPointCoordinateLabelClass}>
          {props.labels.coordinateSystem}
        </span>
        <select
          className={addPointCoordinateFieldClass}
          value={props.coordinateSystem}
          onChange={(event) => {
            const value = event.target.value as SpatialReference;
            props.setCoordinateSystem(value);
            props.onCoordinateSystemChange?.(value);
          }}
        >
          <option value="RD">{props.labels.coordinates[0]}</option>
          <option value="WGS84">{props.labels.coordinates[1]}</option>
        </select>
      </label>

      <div className={addPointCoordinatePairClass}>
        {props.coordinateSystem === "RD" ? (
          <>
            <NumberField
              label={props.labels.x}
              value={props.xCoord}
              setValue={props.setXCoord}
            />
            <NumberField
              label={props.labels.y}
              value={props.yCoord}
              setValue={(value) => {
                props.setYCoord(value);
                props.onYChange?.(value);
              }}
            />
          </>
        ) : (
          <>
            <NumberField
              label={props.labels.longitude}
              value={props.longitude}
              setValue={props.setLongitude}
            />
            <NumberField
              label={props.labels.latitude}
              value={props.latitude}
              setValue={props.setLatitude}
            />
          </>
        )}
      </div>
    </div>
  );
}
