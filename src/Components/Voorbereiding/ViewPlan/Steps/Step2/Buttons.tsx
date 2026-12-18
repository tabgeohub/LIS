import { useAuth, useOpenTable, useMapViewState } from "hooks/zustand/ui";
import { useUpdateData } from "api-hooks/mutations";
import { useViewPlanState } from "../../useViewPlanState";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { confirmDiscardViewPlanChanges } from "../../viewPlanChanges";
import {
  applyViewPlanStep2SaveSuccess,
  buildViewPlanStep2SubmitContext,
  canSubmitViewPlanStep2,
} from "./submitViewPlanStep2";

export default function Buttons({ vluchtnummer, handleCancel, refetch }: {
  vluchtnummer: string;
  handleCancel: () => void;
  refetch: () => void;
}) {
  const { logStep, withLog } = useWizardButtons("View plan - Step 2");
  const { user } = useAuth();
  const store = useViewPlanState();
  const { setStep, selectedPlan, setSelectedIndex, setFilteredPlans, filteredPlans,
    setSelectedPlan, setInitialPlans, initialPlans, clickedPoint, clickedGeometry } = store;
  const { update, loading } = useUpdateData("/flightPlans/vluchtplans");
  const { pointsTable, geometriesTable, setPointsTable, setGeometriesTable, setOpenTable } = useOpenTable();
  const { resetFeatures } = useResetFeatures();
  const { yellowGraphicsLayer } = useMapViewState();

  const submit = () => {
    if (loading || !canSubmitViewPlanStep2({ selectedPlan, userId: user.user_id })) return;
    const { payload, updatedPlan } = buildViewPlanStep2SubmitContext({
      store, vluchtnummer, pointsTable, geometriesTable, userId: user.user_id,
    });
    update({ data: payload, onSuccess: applyViewPlanStep2SaveSuccess({
      updatedPlan, filteredPlans, initialPlans, payload, setFilteredPlans, setInitialPlans,
      setSelectedPlan, refetch, setStep: (step) => {
        setOpenTable(false);
        resetFeatures();
        yellowGraphicsLayer?.removeAll();
        setStep(step);
      }, logStep,
    }) });
  };

  const back = () => {
    if (!confirmDiscardViewPlanChanges({ plan: selectedPlan, fields: store, points: pointsTable, geometries: geometriesTable })) return;
    resetFeatures();
    yellowGraphicsLayer?.removeAll();
    setSelectedPlan(null);
    setSelectedIndex(0);
    setPointsTable([]);
    setGeometriesTable([]);
    setOpenTable(false);
    setStep(1);
  };

  return <WizardButtonBar className="contents" buttons={[
    { label: "Vorige", onClick: withLog("User clicked 'Back' button", back), disabled: loading },
    { label: "Aandachtspunt bewerken", onClick: withLog("User clicked 'Edit point' button", () => setStep(3)),
      disabled: loading || clickedGeometry !== null || !pointsTable[clickedPoint] },
    { label: "Opslaan", onClick: submit, disabled: loading || !canSubmitViewPlanStep2({ selectedPlan, userId: user.user_id }) },
    { label: "Annuleren", onClick: withLog("User clicked 'Cancel' button", handleCancel), disabled: loading },
  ]} />;
}
