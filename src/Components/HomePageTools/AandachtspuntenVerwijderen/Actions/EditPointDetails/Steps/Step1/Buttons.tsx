import { useDeletePointState } from "Components/HomePageTools/AandachtspuntenVerwijderen/state/useDeletePointState";
import Loading from "./Loading";
import { pickPointCoreLogData } from "helpers/points/buildPointUpdatePayload";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { useDeletePointDetailsSubmit } from "../../useDeletePointDetailsSubmit";

export default function Buttons({
  setStep,
}: {
  setStep: (value: number) => void;
}) {
  const { withLog, logStep, labels, content } = useWizardButtons(
    "Edit point details - Step 1"
  );
  const { setMainStep, clear } = useDeletePointState();
  const { handleSubmit: submitDetails, loading, selectedPoint } =
    useDeletePointDetailsSubmit(() => setMainStep("main"), {
      includeYellowGraphicsLayer: true,
    });

  function handleSubmit() {
    submitDetails();
    if (selectedPoint) {
      logStep("User clicked 'Save' button", pickPointCoreLogData(selectedPoint));
    }
  }

  const geometrieLabel =
    content.tools.aandachtspuntenVerwijderen.editPoint.geometrieAanpassen;

  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white px-3 py-2">
        <WizardButtonBar
          className="flex w-full flex-wrap items-center gap-x-2"
          buttons={[
            {
              label: content.common.verwijderen,
              variant: "danger",
              align: "start",
              onClick: withLog("User clicked 'Back' button", () => {
                clear();
                setMainStep("main");
              }),
            },
            {
              label: geometrieLabel,
              variant: "secondary",
              onClick: withLog("User clicked 'Edit geometry' button", () =>
                setStep(2)
              ),
            },
            { label: labels.opslaan, onClick: handleSubmit },
            {
              label: labels.annuleren,
              onClick: withLog("User clicked 'Cancel' button", () =>
                setMainStep("main")
              ),
            },
          ]}
        />
      </div>
      {loading && <Loading />}
    </>
  );
}
