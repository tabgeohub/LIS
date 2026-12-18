import { usePointsFilterStore } from "hooks/filters/usePointsFilterStore";
import { useFlightPlanState } from "Components/Voorbereiding/FlightPlan/useFlightPlanState";
import { useMapViewState } from "hooks/zustand/ui";
import { useHandleCancel } from "hooks/handleCancel/useHandleCancel";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { runWizardCleanup } from "hooks/wizard/useWizardCleanup";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardFilterStep2Buttons } from "../../../common/useWizardFilterStep2Buttons";

function useFlightPlanStep2Actions(setOpenFilter: (value: boolean) => void) {
  const { resetFeatures } = useResetFeatures();
  const store = useFlightPlanState();
  const { mapView, yellowGraphicsLayer, yellowGeometriesGraphicsLayer, clearGraphics } =
    useMapViewState();
  const resetFilters = usePointsFilterStore((s) => s.resetFilters);
  const handleCancel = useHandleCancel();

  return useWizardFilterStep2Buttons({
    setOpenFilter,
    store,
    mapView,
    resetFilters,
    clearYellowLayers: () => {
      yellowGraphicsLayer?.graphics.removeAll();
      yellowGeometriesGraphicsLayer?.graphics.removeAll();
    },
    buildPrevious: (clearSelectionGraphics) => () =>
      runWizardCleanup({ actions: [
        () => store.setStep(2),
        resetFilters,
        () => store.setSelectedPoints([]),
        resetFeatures,
        clearGraphics,
        clearSelectionGraphics,
      ] }),
    buildCancel: () => () =>
      runWizardCleanup({ actions: [resetFeatures, store.clear, handleCancel, resetFilters] }),
  });
}

export default function Buttons({
  setOpenFilter,
}: {
  setOpenFilter: (value: boolean) => void;
}) {
  const { labels, withLog, handlePrevious, handleNext, handleCancel } =
    useFlightPlanStep2Actions(setOpenFilter);
  const count = useFlightPlanState((state) => state.selectedPoints.length + state.selectedGeometries.length);
  return (
    <WizardButtonBar
      className=""
      buttons={[
        {
          label: labels.vorige,
          variant: "secondary",
          onClick: withLog("User clicked 'Back' button", handlePrevious),
        },
        {
          label: labels.annuleren,
          variant: "quiet",
          onClick: withLog("User clicked 'Cancel' button", handleCancel),
        },
        {
          label: labels.volgende + " (" + count + ")",
          variant: "primary",
          onClick: withLog("User clicked 'Next' button", handleNext),
        },
      ]}
    />
  );
}
