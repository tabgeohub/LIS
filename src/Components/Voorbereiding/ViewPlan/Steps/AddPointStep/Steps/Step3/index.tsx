import { useState } from "react";
import Buttons from "./Buttons";
import Form from "./Form";
import CancelModal from "Components/Common/CancelModal";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import {
  addPointBodyClass,
  addPointFooterClass,
  addPointShellClass,
} from "../../addPointStepChrome";

export default function Step3({
  handleCancel,
  resetFormAndState,
  setStepAdd,
}: {
  handleCancel: () => void;
  resetFormAndState: () => void;
  setStepAdd: (value: number) => void;
}) {
  const [openCancelModal, setOpenCancelModal] = useState(false);

  const { setStep } = useViewPlanState();

  return (
    <div className={addPointShellClass}>
      <div className={addPointBodyClass}>
        <Form />
      </div>

      <div className={addPointFooterClass}>
        <Buttons
          handleCancel={handleCancel}
          resetFormAndState={resetFormAndState}
          setStepPoint={setStep}
          setStepAdd={setStepAdd}
        />
      </div>

      <CancelModal
        handleCancel={() => setOpenCancelModal(false)}
        handleSubmit={handleCancel}
        isOpen={openCancelModal}
        setIsOpen={setOpenCancelModal}
      />
    </div>
  );
}
