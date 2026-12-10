import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { ActionType } from "../..";
import { buildFlightPlanPayloadFields } from "Components/HomePage/hooks/flightPlan/usePopulateFlightPlanFormEffect";
import { useUpdateData } from "api-hooks/mutations";
import { useAuth } from "hooks/zustand/ui";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { PANEL_ACTION_ROW_CLASS } from "Components/Common/Wizard/wizardButtonBarClass";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { pickFlightPlanFormValues } from "Components/HomePage/hooks/flightPlan/pickFlightPlanCreateFields";
import {
  mergeFlightPlanPersistenceFields,
  pickFlightPlanPersistenceFields,
} from "helpers/plans/pickFlightPlanPersistenceFields";

export default function Buttons({
  setAction,
}: {
  setAction: (action: ActionType) => void;
}) {
  const store = useFinishedPlansState();
  const { selectedPlan, setSelectedPlan } = store;
  const { user } = useAuth();
  const { update, loading } = useUpdateData(`/flightPlans/vluchtplans`);
  const { logStep, withLog, labels } = useWizardButtons("Second step - Edit flight");

  function handleSubmit() {
    if (!selectedPlan) return;

    const attributes = {
      vluchtnummer: selectedPlan.vluchtnummer,
      ...buildFlightPlanPayloadFields(pickFlightPlanFormValues(store)),
      points: selectedPlan.points_data.flatMap((point) => point.id),
      user_id: user.user_id,
      status: selectedPlan.status,
      id: selectedPlan.id,
    };

    update({ data: attributes, onSuccess: (responseData) => {
      setSelectedPlan(
        mergeFlightPlanPersistenceFields(selectedPlan, responseData.result)
      );
      setAction("none");
    },});

    logStep(
      "User clicked 'Save' button to edit flight plan data",
      pickFlightPlanPersistenceFields(selectedPlan)
    );
  }

  return (
    <>
      <WizardButtonBar
        className={PANEL_ACTION_ROW_CLASS}
        buttons={[
          {
            label: labels.vorige,
            onClick: withLog("User clicked 'Previous' button", () => setAction("none")),
          },
          {
            label: labels.opslaan,
            onClick: handleSubmit,
          },
          {
            label: labels.annuleren,
            onClick: withLog("User clicked 'Cancel' button", () => setAction("none")),
          },
        ]}
      />
      <WizardLoadingOverlay show={loading} variant="offset" />
    </>
  );
}
