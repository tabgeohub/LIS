import { usePopUpState } from "hooks/zustand/ui";
import { useState } from "react";
import { FlightPlanType } from "Types";
import { useAuth } from "hooks/zustand/ui";
import { usePrepreparedFlightPlans } from "api-hooks/flightPlans";
import Buttons from "./Buttons";
import useLogAction from "hooks/useLogAction";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanListShell from "Components/Common/FlightPlanListShell";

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
  const { data: prepreparedFlightPlans } = usePrepreparedFlightPlans({
    regioId: user.role,
    userId: user.user_id,
  });
  usePanelHelp(subStep === 1 ? "Selecteer een vluchtplan" : null);

  if (!prepreparedFlightPlans) return null;

  const filteredPlans = prepreparedFlightPlans.filter(
    (plan) => !plan.points.flatMap((p) => p.id).includes(clickedPoint.id)
  );

  if (subStep === 2) {
    return (
      <div className="p-3 text-sm text-slate-700">
        Aandachtspunt(en) is/zijn toegevoegd aan vluchtplan &apos;
        {clickedPoint.omschrijving}&apos;.
      </div>
    );
  }

  return (
    <div className="h-[55vh]">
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
