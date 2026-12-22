import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useState } from "react";
import { LuHexagon } from "react-icons/lu";
import { useMapViewState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import {
  addToPlanBodyClass,
  addToPlanCountClass,
  addToPlanCountEmptyClass,
  addToPlanFooterClass,
  addToPlanInstructionCardClass,
  addToPlanInstructionIconClass,
  addToPlanInstructionTextClass,
} from "./addToPlanChrome";
import { formatAddToPlanPointCount } from "./addToPlanDisplay";

const DRAW_INSTRUCTION =
  "Teken een gebied om één of meerdere aandachtspunten te selecteren.";
const REVIEW_INSTRUCTION =
  "Klik op 'Toevoegen' als u de in de kaart geselecteerde aandachtspunten wilt toevoegen aan een vluchtplan. Wanneer u de selectie wilt aanpassen, klik dan op 'Annuleren' om terug te gaan naar de resultatenlijst.";

export default function StepYes({
  setStep,
}: {
  setStep: (value: number) => void;
}) {
  const logAction = useLogAction();

  const [subStep, setSubStep] = useState(1);

  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { yellowGraphicsLayer } = useMapViewState();
  const { polygonPoints, setPolygonPoints } = usePointsStore();
  const selectedCount = polygonPoints?.length ?? 0;
  usePanelHelp(subStep === 1 ? DRAW_INSTRUCTION : REVIEW_INSTRUCTION);

  function cancelToKaartlagenlijst(message: string) {
    setSelectedTab("none");
    setSelectedBottomTab("Kaartlagenlijst");
    yellowGraphicsLayer?.removeAll();
    setPolygonPoints([]);
    logAction({
      message,
      step: "Add to plan - Step yes",
    });
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className={addToPlanBodyClass}>
        <div className={addToPlanInstructionCardClass}>
          <span className={addToPlanInstructionIconClass}>
            <LuHexagon className="size-5" aria-hidden />
          </span>
          <p className={addToPlanInstructionTextClass}>
            {subStep === 1 ? DRAW_INSTRUCTION : REVIEW_INSTRUCTION}
          </p>
        </div>

        <p
          role="status"
          className={
            selectedCount === 0 ? addToPlanCountEmptyClass : addToPlanCountClass
          }
        >
          {formatAddToPlanPointCount(selectedCount)}
        </p>
      </div>

      {subStep === 1 && (
        <WizardButtonBar
          className={addToPlanFooterClass}
          buttons={[
            {
              label: "Vorige",
              onClick: () => {
                setStep(1);
                logAction({
                  message: "User clicked 'Back' button",
                  step: "Add to plan - Step yes",
                });
              },
            },
            {
              label: "Volgende",
              disabled: selectedCount === 0,
              onClick: () => {
                setSubStep(2);
                logAction({
                  message: "User clicked 'Next' button",
                  step: "Add to plan - Step yes",
                });
              },
            },
            {
              label: "Annuleren",
              onClick: () =>
                cancelToKaartlagenlijst("User clicked 'Cancel' button"),
            },
          ]}
        />
      )}

      {subStep === 2 && (
        <WizardButtonBar
          className={addToPlanFooterClass}
          buttons={[
            {
              label: "Volgende",
              disabled: selectedCount === 0,
              onClick: () => {
                setStep(4);
                logAction({
                  message: "User clicked 'Add' button",
                  step: "Add to plan - Step yes",
                });
              },
            },
            {
              label: "Annuleren",
              onClick: () =>
                cancelToKaartlagenlijst("User clicked 'Cancel' button"),
            },
          ]}
        />
      )}
    </div>
  );
}
