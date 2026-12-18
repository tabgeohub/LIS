import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

export default function Step1({
  setStep,
  setFase,
}: {
  setStep: (value: number) => void;
  setFase: (value: string) => void;
}) {
  usePanelHelp(
    "Klik op 'Toevoegen' als u de in de kaart geselecteerde aandachtspunten wilt toevoegen aan een vluchtplan. Wanneer u de selectie wilt aanpassen, klik dan op 'Annuleren' om terug te gaan naar de resultatenlijst."
  );

  return (
    <div>
      <div className="mt-4 flex justify-end gap-x-2 px-2">
        <button
          type="button"
          className="primary-button"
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
