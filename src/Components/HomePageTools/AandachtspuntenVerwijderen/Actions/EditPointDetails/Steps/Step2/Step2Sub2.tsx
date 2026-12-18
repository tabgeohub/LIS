import { InputCompNum } from "Components/Common/FormComponents/InputCompNum";
import SelectComp from "Components/Common/FormComponents/SelectComp";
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
      <div className="mt-6 space-y-3">
        <SelectComp
          value={coordinateSystem}
          setValue={setCoordinateSystem}
          label="Coördinatensysteem"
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

        {coordinateSystem === "RD" && (
          <>
            <InputCompNum
              label="X"
              value={xcoordinaat_rd}
              setValue={setXCoordinaat_rd}
            />

            <InputCompNum
              label="Y"
              value={ycoordinaat_rd}
              setValue={setYCoordinaat_rd}
            />
          </>
        )}

        {coordinateSystem === "WGS84" && (
          <>
            <InputCompNum
              label="Longitude"
              value={longitude}
              setValue={setLongitude}
            />
            <InputCompNum
              label="Latitude"
              value={latitude}
              setValue={setLatitude}
            />
          </>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-x-1 text-[12px]">
        <button
          type="button"
          onClick={() => {
            setSubStep(1);

            logAction({
              message: "User clicked 'Back' button",
              step: "Edit point details - Step 2",
            });
          }}
          className="secondary-button"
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
