import DeletePoint from "../DeletePoint";
import { FinishedPointType } from "Types/finished_plans";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import type { EditObservationButtonsProps } from "../../../common/editObservationFormProps";
import {
  observationDetailFooterClass,
  observationFooterActionsClass,
  observationFooterNavClass,
  observationFooterSaveClass,
} from "../../observationEditChrome";

export default function Buttons({
  setAction,
  setOpenEdit,
  handleUpdate,
}: EditObservationButtonsProps & {
  selectedPoint?: FinishedPointType;
}) {
  const { withLog, labels, content } = useWizardButtons("Second step - Form");
  const details =
    content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails;

  return (
    <div className={observationDetailFooterClass}>
      <button
        type="button"
        className={observationFooterNavClass}
        onClick={withLog("User clicked 'Cancel' button", () =>
          setOpenEdit(false)
        )}
      >
        {labels.vorige}
      </button>
      <div className={observationFooterActionsClass}>
        <button
          type="button"
          className={observationFooterNavClass}
          onClick={withLog("User clicked 'Foto's' button", () =>
            setAction("foto")
          )}
        >
          {details.fotoBtn}
        </button>
        <button
          type="button"
          className={observationFooterNavClass}
          onClick={withLog("User clicked 'Change point' button", () =>
            setAction("changePoint")
          )}
        >
          {details.changePointBtn}
        </button>
        <DeletePoint setOpenEdit={setOpenEdit} />
        <button
          type="button"
          className={observationFooterSaveClass}
          onClick={handleUpdate}
        >
          {labels.opslaan}
        </button>
      </div>
    </div>
  );
}
