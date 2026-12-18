import { useAuth } from "hooks/zustand/ui";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { WIZARD_BUTTON_BAR_CLASS } from "Components/Common/Wizard/wizardButtonBarClass";
import { buildCreatePointPayload } from "Components/Voorbereiding/EnrichedAddPoint/helpers/buildCreatePointPayload";
import { useFetchInitialFeatures } from "hooks/features/useFetchInitialFeatures";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { useEnrichedPointState } from "Components/Voorbereiding/EnrichedAddPoint/state/useEnrichedPointState";
import { useCreateData } from "api-hooks/mutations";

export default function Buttons({ handleCancel }: { handleCancel: () => void }) {
  const { user } = useAuth();
  const pointState = useEnrichedPointState();
  const { fetchInitialFeatures } = useFetchInitialFeatures();
  const { create, loading } = useCreateData("/points");
  const { logStep, labels } = useWizardButtons("Third step");

  async function handleSubmit() {
    await create({
      data: buildCreatePointPayload({ point: pointState, user }),
      onSuccess: () => {
        fetchInitialFeatures(user.role);
        logStep("User clicked 'Save' button to save point data", {
          omschrijving: pointState.omschrijving,
          activiteit: pointState.activiteit,
          organisatie: pointState.organisatie,
          specifiekLettenOp: pointState.specifiekLettenOp,
        });
        if (useEnrichedPointState.getState() === pointState) pointState.reset();
      },
    });
  }

  function handleBack() {
    pointState.setStep(1);
  }

  return (
    <WizardButtonBar
      className={WIZARD_BUTTON_BAR_CLASS}
      buttons={[
        { label: labels.vorige, onClick: handleBack, disabled: loading },
        { label: "Coördinaten", onClick: () => pointState.setStep(2), disabled: loading },
        {
          label: labels.opslaan,
          onClick: handleSubmit,
          disabled:
            loading || pointState.omschrijving.trim() === "" || pointState.organisatie === "",
        },
        { label: labels.annuleren, onClick: handleCancel, disabled: loading },
      ]}
    />
  );
}
