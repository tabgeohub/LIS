import { useFormikContext } from "formik";
import InputFormik from "Components/Voorbereiding/SelectedPoint/Common/InputFormik";
import SelectFormik from "Components/Voorbereiding/SelectedPoint/Common/SelectFormik";
import type { EditPointStep2Sub2Props } from "Components/Common/EditPoint/editPointStep2Sub2Props";
import { SpatialReference } from "Types";
import useLogAction from "hooks/useLogAction";
import { useCoordinateSystemSync } from "hooks/editPoint/useCoordinateSystemSync";
import {
  coordinateSystemChangeLogMessage,
  nextValuesAfterCoordinatePatch,
} from "./applyEditPointCoordinatePatch";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useContent } from "hooks/useContent";

export default function Step2Sub2({
  setSubStep,
  handleSubmit,
}: EditPointStep2Sub2Props) {
  const logAction = useLogAction();
  const content = useContent();
  const coordinateLabels = content.voorbereiding.aandachtspuntAanmaken.step3;
  usePanelHelp(
    `Klik op '${content.common.update}' om een voorbeeldpunt te tekenen op de kaart.`
  );

  const { values, setValues } = useFormikContext<{
    id: number;
    herhalen: number;
    omschrijving: string;
    datum: number;
    regio_id: string;
    activiteit_id: string;
    organisatie_id: string;
    specifiek_letten_op: string;
    rd: string;
    wgs84: string;
    vertrouwelijk: number;
    x: number;
    y: number;
    longitude: number;
    latitude: number;
    coordinateSystem: SpatialReference;
  }>();

  useCoordinateSystemSync({
    coordinateSystem: values.coordinateSystem,
    rdX: values.x,
    rdY: values.y,
    latitude: values.latitude,
    longitude: values.longitude,
    patchCoords: (patch) => {
      const nextValues = nextValuesAfterCoordinatePatch(values, patch);
      if (
        Object.is(nextValues.x, values.x) &&
        Object.is(nextValues.y, values.y) &&
        Object.is(nextValues.longitude, values.longitude) &&
        Object.is(nextValues.latitude, values.latitude)
      ) return;
      setValues(nextValues);
      const message = coordinateSystemChangeLogMessage(values.coordinateSystem);
      if (!message) return;
      logAction({
        message,
        newData: {
          x: values.x,
          y: values.y,
          longitude: values.longitude,
          latitude: values.latitude,
        },
      });
    },
  });

  return (
    <div>
      <div className="space-y-3 rounded-card border border-shell-border bg-white p-3">
        <SelectFormik
          label="Coördinatensysteem"
          name="coordinateSystem"
          required={true}
          options={[
            {
              value: "RD",
              label: "RD",
            },
            {
              value: "WGS84",
              label: "WGS84",
            },
          ]}
        />

        {values.coordinateSystem === "RD" && (
          <>
            <InputFormik label="X" name="x" type="number" required={true} />
            <InputFormik label="Y" name="y" type="number" required={true} />
          </>
        )}

        {values.coordinateSystem === "WGS84" && (
          <>
            <InputFormik label={coordinateLabels.long} name="longitude" type="number" />
            <InputFormik label={coordinateLabels.lat} name="latitude" type="number" />
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setSubStep(1);

            logAction({
              message: "User clicked 'Previous' button",
              step: "Edit point details - Step 2",
            });
          }}
          className="secondary-button mr-auto"
        >
          Vorige
        </button>

        <button
          type="button"
          className="primary-button"
          onClick={() => {
            handleSubmit();

            logAction({
              message: "User clicked 'Save' button",
              step: "Edit point details - Step 2",
            });
          }}
        >
          Opslaan
        </button>
      </div>
    </div>
  );
}
