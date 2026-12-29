import type { EditPointStep2Sub2Props } from "Components/Common/EditPoint/editPointStep2Sub2Props";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { useCoordinateSystemSync } from "hooks/editPoint/useCoordinateSystemSync";
import {
  pickDeletePointCoordinateFields,
  useDeletePointState,
} from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { useState } from "react";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { applyDeletePointCoordinatePatch } from "./applyDeletePointCoordinatePatch";

export default function Step2Sub2({
  setSubStep,
  handleSubmit,
}: EditPointStep2Sub2Props) {
  const logAction = useLogAction();
  const content = useContent();
  usePanelHelp(
    content.tools.aandachtspuntenVerwijderen.editPoint.step2.coördinatenInvoeren
  );

  const [coordinateSystem, setCoordinateSystem] = useState<string>("RD");

  const {
    xcoordinaat_rd,
    ycoordinaat_rd,
    latitude,
    longitude,
    setXCoordinaat_rd,
    setYCoordinaat_rd,
    setLatitude,
    setLongitude,
  } = useDeletePointState(pickDeletePointCoordinateFields);

  useCoordinateSystemSync({
    coordinateSystem,
    rdX: xcoordinaat_rd,
    rdY: ycoordinaat_rd,
    latitude,
    longitude,
    patchCoords: (patch) => {
      if (
        (patch.rdX === undefined || Object.is(patch.rdX, xcoordinaat_rd)) &&
        (patch.rdY === undefined || Object.is(patch.rdY, ycoordinaat_rd)) &&
        (patch.latitude === undefined || Object.is(patch.latitude, latitude)) &&
        (patch.longitude === undefined || Object.is(patch.longitude, longitude))
      ) return;
      applyDeletePointCoordinatePatch({ coordinateSystem, patch });

      logAction({
        message: "User changed coordinate system",
        step: "Edit point details - Step 2",
        newData: {
          coordinateSystem,
          xcoordinaat_rd,
          ycoordinaat_rd,
          latitude,
          longitude,
        },
      });
    },
  });

  return (
    <div>
      <div className="space-y-3 rounded-lg border border-shell-border bg-white p-3">
        <label className="block space-y-1 text-sm font-medium text-shell-label">
          <span>Coördinatensysteem</span>
          <select className="inputClass !w-full !text-sm" value={coordinateSystem} onChange={(event) => setCoordinateSystem(event.target.value)}>
            <option value="RD">RD</option>
            <option value="WGS84">WGS84</option>
          </select>
        </label>

        {coordinateSystem === "RD" && (
          <>
            <CoordinateInput label="X" value={xcoordinaat_rd} setValue={setXCoordinaat_rd} />
            <CoordinateInput label="Y" value={ycoordinaat_rd} setValue={setYCoordinaat_rd} />
          </>
        )}

        {coordinateSystem === "WGS84" && (
          <>
            <CoordinateInput label="Lengtegraad" value={longitude} setValue={setLongitude} />
            <CoordinateInput label="Breedtegraad" value={latitude} setValue={setLatitude} />
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setSubStep(1);

            logAction({
              message: "User clicked 'Back' button",
              step: "Edit point details - Step 2",
            });
          }}
          className="secondary-button mr-auto"
        >
          Vorige
        </button>

        <button type="button" className="primary-button" onClick={handleSubmit}>
          Opslaan
        </button>
      </div>
    </div>
  );
}

function CoordinateInput({ label, value, setValue }: { label: string; value: number; setValue: (value: number) => void }) {
  return (
    <label className="block space-y-1 text-sm font-medium text-shell-label">
      <span>{label}</span>
      <input type="number" className="inputClass !w-full !text-sm" value={value || ""} onChange={(event) => setValue(Number(event.target.value))} />
    </label>
  );
}
