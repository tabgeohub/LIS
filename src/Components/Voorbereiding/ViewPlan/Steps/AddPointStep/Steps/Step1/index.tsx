import { useState } from "react";
import { CiWarning } from "react-icons/ci";

import SearchWidget from "Components/Voorbereiding/EnrichedAddPoint/Common/SearchWidget";
import CancelModal from "Components/Common/CancelModal";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";

export default function Step1({
  handleCancel,
  setAddPointStep,
}: {
  handleCancel: () => void;
  setAddPointStep: (value: number) => void;
}) {
  const { setStep } = useViewPlanState();

  const [openCancelModal, setOpenCancelModal] = useState(false);
  const [showText, setShowText] = useState(false);

  const logAction = useLogAction();

  const content = useContent();
  usePanelHelp(
    content.voorbereiding.vluchtplanInformatie.addPointStep.step1.text1
  );

  return (
    <div>
      <div className="bg-gray-100 group cursor-pointer hover:bg-primary border transition-all duration-300 w-[35px] aspect-square border-gray-200 rounded-lg flex items-center justify-center mt-4">
        <div className="bg-primary group-hover:bg-gray-100 border w-2 h-2 rounded-full transition-all duration-300" />
      </div>

      <div className="flex relative justify-between gap-x-1 text-[12px] mt-2">
        <SearchWidget />
        <div className="flex gap-x-1 text-[12px]">
          <button
            type="button"
            onClick={() => {
              setStep(2);

              logAction({
                message: "User clicked 'Vorige' button",
                step: "First step",
              });
            }}
            className="secondary-button"
          >
            {content.common.vorige}
          </button>

          <button
            type="button"
            onClick={() => {
              setAddPointStep(2);
              logAction({
                message: "User clicked 'Invoeren' button",
                step: "First step",
              });
            }}
            className="secondary-button"
          >
            {content.common.invoeren}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowText(true);

              logAction({
                message: "User clicked 'Volgende' button",
                step: "First step",
              });
            }}
            className="primary-button"
          >
            {content.common.volgende}
          </button>

          <button
            type="button"
            onClick={() => {
              setStep(1);

              handleCancel();
              logAction({
                message: "User clicked 'Annuleren' button",
                step: "First step",
              });
            }}
            className="quiet-button"
          >
            {content.common.annuleren}
          </button>
        </div>
      </div>

      {showText && (
        <div className="flex items-center gap-x-2 my-4">
          <CiWarning className="size-6" />

          <p className="text-[12px]">
            {
              content.voorbereiding.vluchtplanInformatie.addPointStep.step1
                .text2
            }
          </p>
        </div>
      )}

      <CancelModal
        handleCancel={() => setOpenCancelModal(false)}
        handleSubmit={handleCancel}
        isOpen={openCancelModal}
        setIsOpen={setOpenCancelModal}
      />
    </div>
  );
}
