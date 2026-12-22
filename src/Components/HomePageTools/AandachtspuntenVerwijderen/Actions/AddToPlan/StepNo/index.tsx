import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { useState } from "react";
import { FlightPlanType } from "Types";
import { useAuth } from "hooks/zustand/ui";
import { usePrepreparedFlightPlans } from "api-hooks/flightPlans";
import Buttons from "./Buttons";
import Step2 from "./Step2";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanListShell from "Components/Common/FlightPlanListShell";

export default function StepNo() {
  const [subStep, setSubStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<FlightPlanType | null>(null);
  const { selectedPoint, setMainStep } = useDeletePointState();
  const { user } = useAuth();
  const { data: prepreparedFlightPlans, isPending, isError, refetch } = usePrepreparedFlightPlans({
    regioId: user.role,
    userId: user.user_id,
  });
  const content = useContent();
  usePanelHelp(
    subStep === 1
      ? content.tools.aandachtspuntenVerwijderen.addToPlan.title
      : null
  );

  if (isPending || isError || !prepreparedFlightPlans) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-shell-ribbon p-3">
        <div role={isError ? "alert" : "status"} className="rounded-lg border border-shell-border bg-white p-4 text-sm text-shell-label">
          {isError ? "Vluchtplannen laden is niet gelukt." : "Vluchtplannen laden..."}
          {isError && <button type="button" className="quiet-button ml-2" onClick={() => refetch()}>Opnieuw proberen</button>}
        </div>
        <button type="button" className="quiet-button mt-3 self-end" onClick={() => setMainStep("main")}>{content.common.annuleren}</button>
      </div>
    );
  }

  const filteredPlans = prepreparedFlightPlans.filter(
    (plan) => !plan.points.flatMap((p) => p.id).includes(selectedPoint?.id!)
  );

  if (subStep === 2) {
    return <Step2 selectedPlan={selectedPlan!} />;
  }

  return (
    <div className="min-h-0 flex-1">
      <FlightPlanListShell
        plans={filteredPlans}
        selectedPlanId={selectedPlan?.id}
        onSelectPlan={(plan) =>
          setSelectedPlan((current) =>
            current?.id === plan.id ? null : (plan as FlightPlanType)
          )
        }
        footer={
          <Buttons selectedPlan={selectedPlan} setSubStep={setSubStep} />
        }
      />
    </div>
  );
}
