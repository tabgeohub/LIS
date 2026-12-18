import FlightPlanPicker from "Components/Common/FlightPlanPicker";
import { useHandleCancel } from "hooks/handleCancel/useHandleCancel";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import useLogAction from "hooks/useLogAction";
import type { FlightPlanType } from "Types";

export default function Step1({
  setOpenModal,
  selectedPlan,
  setSelectedPlan,
}: {
  setOpenModal: (value: boolean) => void;
  selectedPlan: FlightPlanType | null;
  setSelectedPlan: (value: FlightPlanType | null) => void;
}) {
  const logAction = useLogAction();
  const handleCancel = useHandleCancel();
  const content = useContent();
  usePanelHelp(content.voorbereiding.vluchtplanVoorbereiding.text);

  return (
    <FlightPlanPicker
      selectedPlan={selectedPlan}
      warning="Na afronding kan dit vluchtplan niet meer worden aangepast."
      onSelect={(plan) => {
        setSelectedPlan(plan);
        logAction({ message: `User selected ${plan.vluchtnummer} plan` });
      }}
      onNext={() => {
        setOpenModal(true);
        logAction({ message: "User clicked 'Next' button" });
      }}
      onCancel={() => {
        handleCancel();
        setSelectedPlan(null);
        logAction({ message: "User clicked 'Cancel' button" });
      }}
    />
  );
}
