import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import FlightPlanListShell from "Components/Common/FlightPlanListShell";
import useLogAction from "hooks/useLogAction";
import { FlightPlanType } from "Types";

export default function PlansList({
  plans,
  selectedPlan,
  setSelectedPlan,
  setStep,
}: {
  plans: FlightPlanType[];
  selectedPlan: FlightPlanType | null;
  setSelectedPlan: (value: FlightPlanType | null) => void;
  setStep: (value: number) => void;
}) {
  const logAction = useLogAction();
  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();

  return (
    <FlightPlanListShell
      plans={plans}
      selectedPlanId={selectedPlan?.id}
      showStatus
      onSelectPlan={(plan) => {
        setSelectedPlan(plan as FlightPlanType);
        logAction({
          message: "User clicked a plan",
          step: "View plans",
        });
      }}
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
              setSelectedTab("none");
              setSelectedBottomTab("Kaartlagenlijst");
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
