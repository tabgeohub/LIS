import { usePointsFilterStore } from "hooks/filters/usePointsFilterStore";
import { useMapViewState } from "hooks/zustand/ui";
import { useHandleCancel } from "hooks/handleCancel/useHandleCancel";
import { useTemplateFlightState } from "../../templateFlightStates";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardFilterStep2Buttons } from "../../../common/useWizardFilterStep2Buttons";
import {
  runTemplateFlightCancelCleanup,
  runTemplateFlightPreviousCleanup,
} from "../../helpers/templateFlightWizardCleanup";

function useTemplateFlightStep2Actions() {
  const store = useTemplateFlightState();
  const { mapView, yellowGraphicsLayer, clearGraphics } = useMapViewState();
  const resetFilters = usePointsFilterStore((s) => s.resetFilters);
  const handleCancel = useHandleCancel();
  const { resetFeatures } = useResetFeatures();

  return useWizardFilterStep2Buttons({
    setOpenFilter: () => undefined,
    store,
    mapView,
    resetFilters,
    clearYellowLayers: () => yellowGraphicsLayer?.graphics.removeAll(),
    buildPrevious: (clearSelectionGraphics) => () =>
      runTemplateFlightPreviousCleanup({
        previousStep: 1,
        setStep: store.setStep,
        resetFilters,
        clearSelectedPoints: () => store.setSelectedPoints([]),
        clearSelectedGeometries: () => store.setSelectedGeometries([]),
        resetFeatures,
        clearGraphics,
        clearSelectionGraphics,
      }),
    buildCancel: (clearSelectionGraphics) => () =>
      runTemplateFlightCancelCleanup({
        resetFeatures,
        clear: store.clear,
        clearBeforeCancel: true,
        beforeCancel: () => store.setSelectedGeometries([]),
        handleCancel,
        resetFilters,
        clearGraphics,
        clearSelectionGraphics,
      }),
  });
}

export default function Buttons() {
  const { labels, withLog, handlePrevious, handleNext, handleCancel } =
    useTemplateFlightStep2Actions();
  const count = useTemplateFlightState(
    (state) => state.selectedPoints.length + state.selectedGeometries.length
  );

  return (
    <WizardButtonBar
      className=""
      buttons={[
        {
          label: labels.vorige,
          variant: "secondary",
          onClick: withLog("User clicked 'Previous' button", handlePrevious),
        },
        {
          label: labels.annuleren,
          variant: "quiet",
          onClick: withLog("User clicked 'Cancel' button", handleCancel),
        },
        {
          label: `${labels.volgende} (${count})`,
          variant: "primary",
          onClick: withLog("User clicked 'Next' button", handleNext),
        },
      ]}
    />
  );
}
