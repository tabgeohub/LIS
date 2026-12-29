import FormFooterBar from "./FormFooterBar";

export default function EditFormFooter({
  annulerenLabel,
  opslaanLabel,
  onCancel,
  openPointsEditor,
  isSaving = false,
}: {
  annulerenLabel: string;
  opslaanLabel: string;
  onCancel: () => void;
  /** e.g. “Punten bewerken” — must use type="button" inside */
  openPointsEditor: () => void;
  isSaving?: boolean;
}) {
  return (
    <FormFooterBar>
      <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="quiet-button"
          disabled={isSaving}
        >
          {annulerenLabel}
        </button>

        <button
          type="button"
          onClick={openPointsEditor}
          className="secondary-button"
          disabled={isSaving}
        >
          Punten bewerken
        </button>

        <button type="submit" className="primary-button" disabled={isSaving}>
          {isSaving ? "Opslaan..." : opslaanLabel}
        </button>
      </div>
    </FormFooterBar>
  );
}
