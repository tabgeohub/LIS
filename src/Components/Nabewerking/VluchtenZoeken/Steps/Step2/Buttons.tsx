import { useMapViewState } from "hooks/zustand/ui";
import { ActionType } from ".";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { useHandleClearFinishedPlan } from "hooks/handleCancel/useHandleClearFinishedPlan";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { FiClipboard, FiEdit2, FiDownload, FiChevronRight } from "react-icons/fi";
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
    <>
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        <div className="flex flex-col gap-2">
          <button type="button" className="primary-button min-h-11 w-full gap-2"
            onClick={withLog("User clicked 'Waarnemingen' button", () => setAction("waarnemingen"))}>
            <FiClipboard aria-hidden className="size-5 shrink-0" />
            {step2.waarnemingenBtn}
          </button>
          {([
            { label: step2.vluchtBewerken, icon: FiEdit2, action: "vluchtBewerken" as const, log: "User clicked 'Vlucht bewerken' button" },
            { label: step2.vliegrouteExporteren, icon: FiDownload, action: "vliegroute" as const, log: "User clicked 'Vliegroute exporteren' button" },
          ]).map(({ label, icon: Icon, action, log }) => (
            <button key={action} type="button"
              className="flex min-h-11 w-full items-center gap-3 rounded-control border border-border bg-white px-3 py-2 text-left text-sm font-medium text-shell-text hover:border-primary/40 hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onClick={withLog(log, () => setAction(action))}>
              <Icon aria-hidden className="size-5 shrink-0 text-primary" />
              <span className="min-w-0 flex-1 break-words">{label}</span>
              <FiChevronRight aria-hidden className="size-4 shrink-0 text-shell-caption" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-white p-3">
        <button type="button" className="secondary-button"
          onClick={withLog("User clicked 'Previous' button", handlePrevious)}>
          {labels.vorige}
        </button>
        <button type="button" className="quiet-button" onClick={handleCancel}>
          {labels.annuleren}
        </button>
      </div>
    </>
  );
}
