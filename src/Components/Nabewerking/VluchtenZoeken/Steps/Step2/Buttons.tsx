import { useMapViewState } from "hooks/zustand/ui";
import { ActionType } from ".";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { useHandleClearFinishedPlan } from "hooks/handleCancel/useHandleClearFinishedPlan";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { PANEL_ACTION_ROW_CLASS } from "Components/Common/Wizard/wizardButtonBarClass";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { clearFinishedPlanStep2Layers } from "./clearFinishedPlanStep2Layers";
import { runFinishedPlanStep2ExitCleanup } from "./runFinishedPlanStep2ExitCleanup";

/**
 * Nabewerking hotspot action row — explicit iOS button hierarchy:
 * Waarnemingen = primary CTA; middle actions = secondary; Annuleren = quiet.
 */
export default function Buttons({
  setAction,
}: {
  setAction: (value: ActionType) => void;
}) {
  const { withLog, labels, content } = useWizardButtons("Second step");
  const { setStep } = useFinishedPlansState();
  const { resetFeatures } = useResetFeatures();
  const {
    graphicsLayer,
    graphicsLayerHover,
    redGraphicsLayer,
    geometriesGraphicsLayer,
    mapView,
  } = useMapViewState();
  const handleClear = useHandleClearFinishedPlan();

  const clearOverlayLayers = () =>
    clearFinishedPlanStep2Layers({
      graphicsLayer,
      graphicsLayerHover,
      redGraphicsLayer,
      geometriesGraphicsLayer,
    });

  const exitCleanup = () =>
    runFinishedPlanStep2ExitCleanup({
      clearOverlayLayers,
      resetFeatures,
      handleClear,
    });

  async function handlePrevious() {
    if (!mapView) return;

    const layers = mapView.map?.layers.filter((l) => l.title === "PathPoints");
    if (layers && layers.length > 0) {
      layers.forEach((layer) => mapView.map?.remove(layer));
    }

    exitCleanup();
    setStep(1);
  }

  function handleCancel() {
    setStep(1);
    exitCleanup();
  }

  const step2 = content.nabewerking.vluchtenZoeken.step2;

  return (
    <WizardButtonBar
      className={`${PANEL_ACTION_ROW_CLASS} border-t border-border pt-lis-section`}
      buttons={[
        {
          label: labels.vorige,
          variant: "secondary",
          onClick: withLog("User clicked 'Previous' button", handlePrevious),
        },
        {
          label: step2.waarnemingenBtn,
          variant: "primary",
          onClick: withLog("User clicked 'Waarnemingen' button", () =>
            setAction("waarnemingen")
          ),
        },
        {
          label: step2.vluchtBewerken,
          variant: "secondary",
          onClick: withLog("User clicked 'Vlucht bewerken' button", () =>
            setAction("vluchtBewerken")
          ),
        },
        {
          label: step2.vliegrouteExporteren,
          variant: "secondary",
          onClick: withLog("User clicked 'Vliegroute exporteren' button", () =>
            setAction("vliegroute")
          ),
        },
        {
          label: labels.annuleren,
          variant: "quiet",
          onClick: handleCancel,
        },
      ]}
    />
  );
}
