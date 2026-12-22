import { useState } from "react";
import { CiWarning } from "react-icons/ci";
import { FiMapPin } from "react-icons/fi";

import SearchWidget from "Components/Voorbereiding/EnrichedAddPoint/Common/SearchWidget";
import CancelModal from "Components/Common/CancelModal";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { useEnrichedPointState } from "Components/Voorbereiding/EnrichedAddPoint/state/useEnrichedPointState";
import { hasLocation } from "Components/Voorbereiding/EnrichedAddPoint/helpers/pointLocation";
import {
  addPointBodyClass,
  addPointFooterClass,
  addPointLocationCardClass,
  addPointLocationInstructionClass,
  addPointLocationPinClass,
  addPointSelectedPanelClass,
  addPointShellClass,
  addPointWarningClass,
  addPointWarningIconClass,
  formatAddPointSelection,
} from "../../addPointStepChrome";

export default function Step1({
  handleCancel,
  setAddPointStep,
}: {
  handleCancel: () => void;
  setAddPointStep: (value: number) => void;
}) {
  const { setStep } = useViewPlanState();
  const point = useEnrichedPointState();

  const [openCancelModal, setOpenCancelModal] = useState(false);
  const [showText, setShowText] = useState(false);

  const logAction = useLogAction();

  const content = useContent();
  usePanelHelp(
    content.voorbereiding.vluchtplanInformatie.addPointStep.step1.text1
  );

  const locationChosen = hasLocation(point);

  return (
    <div className={addPointShellClass}>
      <div className={addPointBodyClass}>
        <div className={addPointLocationCardClass}>
          <span className={addPointLocationPinClass}>
            <FiMapPin className="size-5" aria-hidden />
          </span>
          <p className={addPointLocationInstructionClass}>
            {content.voorbereiding.vluchtplanInformatie.addPointStep.step1.text1}
          </p>
        </div>

        <SearchWidget />

        {locationChosen && (
          <div className={addPointSelectedPanelClass}>
            {formatAddPointSelection(point)}
          </div>
        )}

        {showText && (
          <div className={addPointWarningClass} role="status">
            <CiWarning className={addPointWarningIconClass} aria-hidden />
            <p>
              {
                content.voorbereiding.vluchtplanInformatie.addPointStep.step1
                  .text2
              }
            </p>
          </div>
        )}
      </div>

      <div className={addPointFooterClass}>
        <button
          type="button"
          onClick={() => {
            setStep(2);

            logAction({
              message: "User clicked 'Vorige' button",
              step: "First step",
            });
          }}
          className="secondary-button mr-auto"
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

      <CancelModal
        handleCancel={() => setOpenCancelModal(false)}
        handleSubmit={handleCancel}
        isOpen={openCancelModal}
        setIsOpen={setOpenCancelModal}
      />
    </div>
  );
}
