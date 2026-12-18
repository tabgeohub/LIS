import { useMapViewState } from "hooks/zustand/ui";
import { usePointsFilterStore } from "hooks/filters/usePointsFilterStore";
import { useCreateData } from "api-hooks/mutations";
import { useCancelCreateFlightPlan } from "hooks/handleCancel/useCancelCreateFlightPlan";
import { useTemplateFlightState } from "../../templateFlightStates";
import { useAuth } from "hooks/zustand/ui";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { useGeometriesStore } from "hooks/features";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import {
  createTemplateFlightClearSelectionGraphics,
  runTemplateFlightCancelCleanup,
  runTemplateFlightPreviousCleanup,
} from "../../helpers/templateFlightWizardCleanup";
import { collectTemplateFlightPointIds } from "./buildTemplateFlightSubmitIds";

export default function Buttons({ name }: { name: string }) {
  const { resetFilters } = usePointsFilterStore();
  const handleCancel = useCancelCreateFlightPlan();
  const { clearGraphics, mapView } = useMapViewState();
  const { resetFeatures } = useResetFeatures();
  const { create, loading } = useCreateData("/templateFlight");
  const { logStep, withLog, labels } = useWizardButtons("Third step");
  const { user } = useAuth();
  const store = useTemplateFlightState();
  const {
    selectedPoints2,
    selectedPoints,
    setSelectedPoints2,
    setStep,
    clear,
    selectedGeometries,
    selectedGeometries2,
    setSelectedGeometries2,
  } = store;
  const { dbGeometries } = useGeometriesStore();

  const clearSelectionGraphics = createTemplateFlightClearSelectionGraphics({
    mapView,
    selectedGraphics: store.selectedGraphics,
    setSelectedGraphics: store.setSelectedGraphics,
    hoveredGraphic: store.hoveredGraphic,
    setHoveredGraphic: store.setHoveredGraphic,
  });

  const handleSubmit = () => {
    const { uniquePointIds, uniqueSelectedGeometryIds } =
      collectTemplateFlightPointIds({
        selectedGeometries,
        selectedGeometries2,
        selectedPoints,
        selectedPoints2,
        dbGeometries,
      });

    logStep("User clicked 'Save' button to save flight template data", {
      name,
      points: uniquePointIds,
      geometries: uniqueSelectedGeometryIds,
    });

    create({
      data: { points: uniquePointIds, name, regio_id: user.role },
      onSuccess: () => {
        clear();
        clearGraphics();
      },
    });
  };

  const handlePrevious = () =>
    runTemplateFlightPreviousCleanup({
      previousStep: 2,
      setStep,
      resetFilters,
      clearSelectedPoints: () => setSelectedPoints2([]),
      clearSelectedGeometries: () => setSelectedGeometries2([]),
      resetFeatures,
      clearGraphics,
      clearSelectionGraphics,
    });

  const handleCancelClick = () =>
    runTemplateFlightCancelCleanup({
      resetFeatures,
      clear,
      handleCancel,
      resetFilters,
      clearGraphics,
      clearSelectionGraphics,
    });

  return (
    <>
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
            onClick: withLog("User clicked 'Cancel' button", handleCancelClick),
          },
          {
            label: labels.opslaan,
            variant: "primary",
            onClick: withLog("User clicked 'Save' button", handleSubmit),
          },
        ]}
      />
      <WizardLoadingOverlay show={loading} />
    </>
  );
}
