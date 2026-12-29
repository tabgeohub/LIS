import { useMapViewState } from "hooks/zustand/ui";
import { useHandleCancel } from "hooks/handleCancel/useHandleCancel";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { runWizardCleanup } from "hooks/wizard/useWizardCleanup";

export default function Buttons() {
  const { graphicsLayer } = useMapViewState();
  const { clear, setStep, selectedPlan } = useReuseFlightPlan();
  const handleCancel = useHandleCancel();
  const { withLog, labels, content } = useWizardButtons("First step");

  function handleNext() {
    if (!graphicsLayer) return;
    graphicsLayer.graphics.removeAll();
    setStep(2);
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-shell-border bg-white p-3">
      <button
        type="button"
        className="primary-button"
        disabled={!selectedPlan}
        onClick={withLog("User clicked 'Next' button", handleNext)}
      >
        {content.voorbereiding.vluchtplanHergebruiken.step1.kopieerVluchtplan}
      </button>
      <button
        type="button"
        className="quiet-button !px-2"
        onClick={withLog("User clicked 'Cancel' button", () =>
          runWizardCleanup({ actions: [() => handleCancel(), clear] })
        )}
      >
        {labels.annuleren}
      </button>
    </div>
  );
}
