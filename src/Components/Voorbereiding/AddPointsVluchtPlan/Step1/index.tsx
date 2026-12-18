import FlightPlanPicker from "Components/Common/FlightPlanPicker";
import { useAddPointStates } from "../useAddPointStates";
import { useHandleCancel } from "hooks/handleCancel/useHandleCancel";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

export default function Step1() {
  const { setStep, selectedPlan, setSelectedPlan, clear } = useAddPointStates();
  const logAction = useLogAction();
  const handleCancel = useHandleCancel();
  const content = useContent();
  usePanelHelp(content.voorbereiding.aandachtspuntToevoegenAan.step1.header);

  return (
    <FlightPlanPicker
      selectedPlan={selectedPlan}
      onSelect={(plan) => {
        setSelectedPlan(plan);
        logAction({ message: `User selected ${plan.vluchtnummer} plan`, step: "Step 1" });
      }}
      onNext={() => setStep(2)}
      onCancel={() => {
        handleCancel();
        clear();
      }}
    />
  );
}
