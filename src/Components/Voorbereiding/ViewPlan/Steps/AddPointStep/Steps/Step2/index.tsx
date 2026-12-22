/* eslint-disable react-hooks/exhaustive-deps */
import { useMapViewState } from "hooks/zustand/ui";

import { useState } from "react";
import { useEnrichedPointState } from "Components/Voorbereiding/EnrichedAddPoint/state/useEnrichedPointState";
import { pickEnrichedCoordinateControls } from "Components/Voorbereiding/EnrichedAddPoint/state/pickEnrichedCoordinateControls";
import CancelModal from "Components/Common/CancelModal";
import { createNewPoint } from "Components/Voorbereiding/EnrichedAddPoint/helpers/createNewPoint";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import CoordinateFields from "Components/Common/CoordinateFields";
import useCoordinatesWatcher from "Components/Voorbereiding/EnrichedAddPoint/Steps/Step2/useCoordinatesWatcher";
import { syncEnrichedCoordsForPreview } from "Components/Voorbereiding/EnrichedAddPoint/Steps/Step2/syncEnrichedCoordsForPreview";
import {
  addPointBodyClass,
  addPointFooterClass,
  addPointShellClass,
} from "../../addPointStepChrome";

export default function Step2({
  handleCancel,
  setAddPointStep,
}: {
  handleCancel: () => void;
  setAddPointStep: (value: number) => void;
}) {
  const { redGraphicsLayer } = useMapViewState();
  const [openCancelModal, setOpenCancelModal] = useState(false);

  const state = useEnrichedPointState();
  const coords = pickEnrichedCoordinateControls(state);

  function handleUpdate(): void {
    if (!redGraphicsLayer) return;

    const { drawLon, drawLat } = syncEnrichedCoordsForPreview(coords);

    createNewPoint({
      redGraphicsLayer,
      setCurrentPoint: state.setCurrentPoint,
      xCoord: drawLon,
      yCoord: drawLat,
    });
  }

  useCoordinatesWatcher();

  const content = useContent();
  usePanelHelp(
    content.voorbereiding.vluchtplanInformatie.addPointStep.step2.text
  );

  return (
    <div className={addPointShellClass}>
      <div className={addPointBodyClass}>
        <CoordinateFields
          coordinateSystem={coords.coordinateSystem}
          setCoordinateSystem={state.setCoordinateSystem}
          xCoord={coords.xCoord}
          setXCoord={coords.setXCoord}
          yCoord={coords.yCoord}
          setYCoord={coords.setYCoord}
          longitude={coords.longitude}
          setLongitude={coords.setLongitude}
          latitude={coords.latitude}
          setLatitude={coords.setLatitude}
          labels={{
            coordinateSystem:
              content.voorbereiding.vluchtplanInformatie.addPointStep.step2
                .Coördinatensysteem,
            coordinates:
              content.voorbereiding.vluchtplanInformatie.addPointStep.step2
                .coordinates,
            x: content.voorbereiding.vluchtplanInformatie.addPointStep.step2.x,
            y: content.voorbereiding.vluchtplanInformatie.addPointStep.step2.y,
            longitude:
              content.voorbereiding.vluchtplanInformatie.addPointStep.step2.long,
            latitude:
              content.voorbereiding.vluchtplanInformatie.addPointStep.step2.lat,
          }}
        />
      </div>

      <div className={addPointFooterClass}>
        <button
          type="button"
          onClick={() => setAddPointStep(1)}
          className="secondary-button mr-auto"
        >
          {content.common.vorige}
        </button>

        <button type="button" onClick={handleUpdate} className="secondary-button">
          {content.common.update}
        </button>

        <button
          type="button"
          onClick={() => setAddPointStep(3)}
          disabled={coords.xCoord === 0 && coords.yCoord === 0}
          className="primary-button"
        >
          {content.common.volgende}
        </button>

        <button type="button" onClick={handleCancel} className="quiet-button">
          {content.common.annuleren}
        </button>
      </div>

      <CancelModal
        handleCancel={() => setOpenCancelModal(false)}
        handleSubmit={handleCancel}
        isOpen={openCancelModal}
        setIsOpen={setOpenCancelModal}
      />
    </div>
  );
}
