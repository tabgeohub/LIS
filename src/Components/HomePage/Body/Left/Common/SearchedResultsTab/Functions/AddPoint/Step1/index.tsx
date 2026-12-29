import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { FiMapPin } from "react-icons/fi";

export default function Step1({
  setStep,
  setFase,
  pointCount,
}: {
  setStep: (value: number) => void;
  setFase: (value: string) => void;
  pointCount: number;
}) {
  usePanelHelp(
    "Klik op 'Toevoegen' om de aandachtspunten uit de zoekresultaten aan een vluchtplan toe te voegen. Klik op 'Annuleren' om terug te gaan naar de resultatenlijst."
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <div className="flex items-start gap-3 rounded-card border border-shell-border bg-white p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FiMapPin className="size-5" aria-hidden /></span>
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-semibold text-shell-text">{pointCount} {pointCount === 1 ? "aandachtspunt" : "aandachtspunten"}</p>
            <p className="text-sm leading-6 text-shell-label">Voeg de aandachtspunten uit de zoekresultaten toe aan een vluchtplan.</p>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-shell-border bg-white p-3">
        <button
          type="button"
          className="primary-button"
          disabled={pointCount === 0}
          onClick={() => setStep(2)}
        >
          Toevoegen
        </button>
        <button
          type="button"
          className="quiet-button"
          onClick={() => setFase("all")}
        >
          Annuleren
        </button>
      </div>
    </div>
  );
}
