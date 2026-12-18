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
  const { selectedPoint } = useDeletePointState();
  const { user } = useAuth();
  const { data: prepreparedFlightPlans } = usePrepreparedFlightPlans({
    regioId: user.role,
    userId: user.user_id,
  });
  const content = useContent();
  usePanelHelp(
    subStep === 1
      ? content.tools.aandachtspuntenVerwijderen.addToPlan.title
      : null
  );

  if (!prepreparedFlightPlans) return null;

  const filteredPlans = prepreparedFlightPlans.filter(
    (plan) => !plan.points.flatMap((p) => p.id).includes(selectedPoint?.id!)
  );

  if (subStep === 2) {
    return <Step2 selectedPlan={selectedPlan!} />;
  }

  return (
    <div className="h-[55vh]">
      <FlightPlanListShell
        plans={filteredPlans}
        selectedPlanId={selectedPlan?.id}
        onSelectPlan={(plan) =>
          setSelectedPlan((current) =>
            current?.id === plan.id ? null : (plan as FlightPlanType)
          )
        }
        footer={
          <Buttons selectedPlan={selectedPlan!} setSubStep={setSubStep} />
        }
      />
    </div>
  );
}
