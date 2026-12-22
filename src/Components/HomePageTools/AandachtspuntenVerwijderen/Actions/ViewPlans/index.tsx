import PlansList from "./PlansList";
import { useState } from "react";
import PlanInformation from "./PlanInformation";
import { usePointFlightPlans } from "api-hooks/flightPlans";
import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import { FlightPlanType } from "Types";
import LoadingBars from "Components/Common/LoadingBars";
import { useContent } from "hooks/useContent";

export default function ViewPlans() {
  const [selectedPlan, setSelectedPlan] = useState<FlightPlanType | null>(null);

  const { selectedPoint, setMainStep } = useDeletePointState();
  const { common } = useContent();

  const [step, setStep] = useState(1);

  const { data: plans, isPending: loading, isError, refetch } = usePointFlightPlans(
    selectedPoint?.id
  );

  if (!plans) return (
    <div className="flex h-full min-h-0 flex-col bg-shell-ribbon p-3">
      <div role={isError ? "alert" : "status"} className="rounded-lg border border-shell-border bg-white p-4 text-sm text-shell-label">
        {isError ? "Vluchtplannen laden is niet gelukt." : "Vluchtplannen laden..."}
        {isError && <button type="button" className="quiet-button ml-2" onClick={() => refetch()}>Opnieuw proberen</button>}
      </div>
      <button type="button" className="quiet-button mt-3 self-end" onClick={() => setMainStep("main")}>{common.annuleren}</button>
    </div>
  );

  return (
    <div className="h-full min-h-0">
      {loading && <LoadingBars />}

      {step === 1 && (
        <PlansList
          selectedPlan={selectedPlan}
          setSelectedPlan={setSelectedPlan}
          plans={plans}
          setStep={setStep}
          step={step}
        />
      )}

      {step === 2 && selectedPlan && (
        <PlanInformation
          setSelectedPlan={setSelectedPlan}
          setStep={setStep}
          selectedPlan={selectedPlan}
        />
      )}
    </div>
  );
}
