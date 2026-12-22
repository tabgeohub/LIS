import { usePopUpState } from "hooks/zustand/ui";
import { useState } from "react";
import { FlightPlanType } from "Types";
import { useAuth } from "hooks/zustand/ui";
import { usePrepreparedFlightPlans } from "api-hooks/flightPlans";
import Buttons from "./Buttons";
import useLogAction from "hooks/useLogAction";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanListShell from "Components/Common/FlightPlanListShell";
import { AddToPlanPlanLoadState } from "../AddToPlanPlanLoadState";
import { AddToPlanSuccessCard } from "../AddToPlanSuccessCard";
import {
  addToPlanBodyClass,
  addToPlanListShellClass,
} from "../addToPlanChrome";
import { filterPlansWithoutPoint } from "../addToPlanDisplay";

export default function StepNo({
  setStep,
}: {
  setStep: (value: number) => void;
}) {
  const logAction = useLogAction();
  const [subStep, setSubStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<FlightPlanType | null>(null);
  const { clickedPoint } = usePopUpState();
  const { user } = useAuth();
  const {
    data: prepreparedFlightPlans,
    isPending,
    isError,
    refetch,
  } = usePrepreparedFlightPlans({
    regioId: user.role,
    userId: user.user_id,
  });
  usePanelHelp(subStep === 1 ? "Selecteer een vluchtplan" : null);

  if (isPending || isError || !prepreparedFlightPlans) {
    return (
      <AddToPlanPlanLoadState
        isError={isError}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  const filteredPlans = filterPlansWithoutPoint(
    prepreparedFlightPlans,
    clickedPoint.id
  );

  if (subStep === 2) {
    return (
      <div className={addToPlanBodyClass}>
        <AddToPlanSuccessCard plan={selectedPlan} />
      </div>
    );
  }

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${addToPlanListShellClass}`}>
      <FlightPlanListShell
        plans={filteredPlans}
        selectedPlanId={selectedPlan?.id}
        onSelectPlan={(plan) => {
          setSelectedPlan(plan as FlightPlanType);
          logAction({
            message: "User clicked a plan",
            step: "Add to plan - Step no",
          });
        }}
        footer={
          <Buttons
            selectedPlan={selectedPlan}
            setSubStep={setSubStep}
            setStep={setStep}
          />
        }
      />
    </div>
  );
}
