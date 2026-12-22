import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { ActionType } from "../..";
import { buildFlightPlanPayloadFields } from "Components/HomePage/hooks/flightPlan/usePopulateFlightPlanFormEffect";
import { useUpdateData } from "api-hooks/mutations";
import { useAuth } from "hooks/zustand/ui";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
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
      <div className="flex w-full flex-wrap items-center justify-end gap-2">
        <button type="button" className="secondary-button mr-auto"
          onClick={withLog("User clicked 'Previous' button", () => setAction("none"))}>
          {labels.vorige}
        </button>
        <button type="button" className="quiet-button"
          onClick={withLog("User clicked 'Cancel' button", () => setAction("none"))}>
          {labels.annuleren}
        </button>
        <button type="button" className="primary-button" onClick={handleSubmit}>
          {labels.opslaan}
        </button>
      </div>
      <WizardLoadingOverlay show={loading} variant="offset" />
    </>
  );
}
