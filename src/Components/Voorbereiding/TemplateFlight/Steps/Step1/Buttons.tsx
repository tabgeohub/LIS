import { useTemplateFlightState } from "../../templateFlightStates";
import { useCreateData } from "api-hooks/mutations";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import {
  applyTemplateNameCreateOutcome,
  isTemplateNameNextDisabled,
} from "../../templateFlightStep1Actions";

export default function Buttons({
  name,
  onCreateError,
}: {
  name: string;
  onCreateError: (error: string | null) => void;
}) {
  const { logStep, labels } = useWizardButtons("First step");
  const { step, setStep } = useTemplateFlightState();
  const { create, loading } = useCreateData("/templateFlight/templateName");

  const handleNext = async () => {
    if (isTemplateNameNextDisabled(name, loading)) return;

    onCreateError(null);
    let created = false;
    let createError: string | null = null;

    await create({
      data: { name },
      onSuccess: () => {
        created = true;
        setStep(step + 1);
        logStep("User clicked 'Next' button to create a flight template", {
          name,
        });
      },
      onError: (message) => {
        createError = message;
      },
      disableErrorMessage: true,
      disableSuccessMessage: true,
    });

    const outcome = applyTemplateNameCreateOutcome({
      name,
      ok: created,
      error: createError,
    });
    if (!outcome.advanced) {
      onCreateError(outcome.error);
    }
  };

  return (
    <WizardButtonBar
      className=""
      buttons={[
        {
          label: labels.volgende,
          onClick: () => {
            void handleNext();
          },
          disabled: isTemplateNameNextDisabled(name, loading),
        },
      ]}
    />
  );
}
