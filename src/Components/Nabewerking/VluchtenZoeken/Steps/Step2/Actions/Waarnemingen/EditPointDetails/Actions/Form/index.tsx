import InputComp from "Components/Common/FormComponents/InputComp";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { useEffect, useState } from "react";
import Buttons from "./Buttons";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { useUpdateData } from "api-hooks/mutations";
import LoadingBars from "Components/Common/LoadingBars";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { submitEditPointDetails } from "./submitEditPointDetails";
import type { EditObservationFormProps } from "../../../common/editObservationFormProps";
import {
  ObservationDetailFields,
  ObservationReadOnlyField,
} from "../../../common/ObservationDetailFields";
import { formatObservationTimestampDisplay } from "../../../common/formatObservationTimestampDisplay";
import {
  observationDetailBodyClass,
  observationDetailShellClass,
} from "../../observationEditChrome";

export default function Form({
  setAction,
  setOpenEdit,
}: EditObservationFormProps) {
  const logAction = useLogAction();

  const { selectedPoint, selectedPlan, setSelectedPlan, setSelectedPoint } =
    useFinishedPlansState();

  const { resetFeatures } = useResetFeatures();

  const { update, loading } = useUpdateData(`/points/${selectedPoint?.id}`);

  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [omschrijving, setOmschrijving] = useState("");

  const content = useContent();
  const help =
    content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails.help;
  usePanelHelp(
    selectedPoint
      ? [help.photos, help.changePoint, help.deleteObservation, help.save]
      : null
  );

  useEffect(() => {
    if (!selectedPoint) return;

    setEmail("");
    setComment(selectedPoint?.point_comment);
    setOmschrijving(selectedPoint?.omschrijving);
  }, [selectedPoint]);

  function handleUpdate() {
    submitEditPointDetails({
      selectedPoint,
      selectedPlan,
      omschrijving,
      comment,
      update,
      setSelectedPoint,
      setSelectedPlan,
      resetFeatures,
      setAction,
      logAction,
    });
  }

  if (!selectedPoint) return <div></div>;

  const currentPoint = selectedPlan?.points_data.find(
    (p) => p.id === selectedPoint?.id
  );

  const isAdHoc =
    selectedPoint?.omschrijving?.toLowerCase().includes("ad hoc") || false;

  const labels =
    content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails
      .labels;

  const finishedAtDisplay = formatObservationTimestampDisplay(
    selectedPoint.finished_at
  );

  return (
    <div className={observationDetailShellClass}>
      <div className={observationDetailBodyClass}>
        <ObservationDetailFields
          stacked
          vluchtnummer={selectedPlan?.vluchtnummer || ""}
          datumDisplay={formatObservationTimestampDisplay(selectedPoint.datum)}
          finishedAtDisplay={
            finishedAtDisplay === "-" ? undefined : finishedAtDisplay
          }
          waarnemer={selectedPlan?.waarnemer || ""}
          email={email}
          setEmail={setEmail}
          comment={comment}
          setComment={setComment}
          showSpoed={Boolean(currentPoint?.spoed)}
          spoedEmail={currentPoint?.spoedemail}
          leadingFields={
            isAdHoc ? (
              <InputComp
                stacked
                value={omschrijving}
                label={labels.aandachtspunt}
                setValue={setOmschrijving}
              />
            ) : (
              <ObservationReadOnlyField
                stacked
                label={labels.aandachtspunt}
                value={omschrijving}
              />
            )
          }
        />

        {isAdHoc && (
          <button
            type="button"
            onClick={() => {
              setAction("editPointCoordinates");

              logAction({
                message: "User clicked 'Edit point coordinates' button",
                step: "Second step - Form",
              });
            }}
            className="secondary-button !min-h-10"
          >
            {
              content.nabewerking.vluchtenZoeken.step2.waarnemingen
                .editPointDetails.editPointCoordinatesBtn
            }
          </button>
        )}
      </div>

      <Buttons
        handleUpdate={handleUpdate}
        setOpenEdit={setOpenEdit}
        setAction={setAction}
        selectedPoint={selectedPoint}
      />

      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-500/20">
          <LoadingBars />
        </div>
      )}
    </div>
  );
}
