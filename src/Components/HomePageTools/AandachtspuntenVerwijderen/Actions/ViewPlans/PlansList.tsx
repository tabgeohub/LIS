import FlightPlanListShell from "Components/Common/FlightPlanListShell";
import useLogAction from "hooks/useLogAction";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { FlightPlanType } from "Types";

export default function PlansList({
  plans,
  selectedPlan,
  setSelectedPlan,
  setStep,
  step,
}: {
  plans: FlightPlanType[];
  selectedPlan: FlightPlanType | null;
  setSelectedPlan: (value: FlightPlanType | null) => void;
  setStep: (value: number) => void;
  step: number;
}) {
  const { setMainStep } = useDeletePointState();
  const logAction = useLogAction();

  return (
    <FlightPlanListShell
      plans={plans}
      selectedPlanId={selectedPlan?.id}
      filterResetDeps={[plans, step]}
      onSelectPlan={(plan) => setSelectedPlan(plan as FlightPlanType)}
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              setStep(2);
              logAction({
                message: "User clicked 'Next' button",
                step: "View plans",
              });
            }}
            disabled={!selectedPlan}
            className="primary-button"
          >
            Volgende
          </button>
          <button
            type="button"
            onClick={() => {
              setMainStep("main");
              logAction({
                message: "User clicked 'Cancel' button",
                step: "View plans",
              });
            }}
            className="quiet-button"
          >
            Annuleren
          </button>
        </>
      }
    />
  );
}
