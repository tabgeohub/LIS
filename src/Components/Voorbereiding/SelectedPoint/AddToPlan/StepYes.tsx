import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useState } from "react";
import { LuHexagon } from "react-icons/lu";
import { useMapViewState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { PANEL_ACTION_ROW_CLASS } from "Components/Common/Wizard/wizardButtonBarClass";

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
  const { setPolygonPoints } = usePointsStore();
  usePanelHelp(
    subStep === 1
      ? "Teken een gebied om één of meerdere aandachtspunten te selecteren."
      : "Klik op 'Toevoegen' als u de in de kaart geselecteerde aandachtspunten wilt toevoegen aan een vluchtplan. Wanneer u de selectie wilt aanpassen, klik dan op 'Annuleren' om terug te gaan naar de resultatenlijst."
  );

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
    <div className="p-1">
      {subStep === 1 && (
        <>
          <button
            type="button"
            className="rounded border border-primary/30 bg-primary/10 p-1 transition-all group hover:bg-primary"
          >
            <LuHexagon className="text-2xl text-primary transition-all group-hover:text-white" />
          </button>

          <WizardButtonBar
            className={PANEL_ACTION_ROW_CLASS}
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
        </>
      )}

      {subStep === 2 && (
        <WizardButtonBar
          className={PANEL_ACTION_ROW_CLASS}
          buttons={[
            {
              label: "Volgende",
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
