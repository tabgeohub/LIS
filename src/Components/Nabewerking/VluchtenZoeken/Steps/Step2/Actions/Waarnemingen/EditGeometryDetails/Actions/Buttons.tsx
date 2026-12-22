import { useContent } from "hooks/useContent";
import { FinishedGeometryType } from "Types/finished_plans";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import type { EditObservationButtonsProps } from "../../common/editObservationFormProps";

export default function Buttons({
  setAction,
  setOpenEdit,
  handleUpdate,
}: EditObservationButtonsProps & {
  selectedGeometry?: FinishedGeometryType;
}) {
  const { withLog, labels } = useWizardButtons("Second step - Edit geometry");
  const content = useContent();
  const fotoLabel =
    content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails.fotoBtn;

  return (
    <div className="flex w-full min-w-0 items-center gap-2 overflow-x-auto">
      <button
        type="button"
        className="secondary-button shrink-0"
        onClick={withLog("User clicked 'Cancel' button", () =>
          setOpenEdit(false)
        )}
      >
        {labels.vorige}
      </button>
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="secondary-button shrink-0"
          onClick={withLog("User clicked 'Foto's' button", () =>
            setAction("foto")
          )}
        >
          {fotoLabel}
        </button>
        <button
          type="button"
          className="primary-button shrink-0"
          onClick={handleUpdate}
        >
          {labels.opslaan}
        </button>
      </div>
    </div>
  );
}
