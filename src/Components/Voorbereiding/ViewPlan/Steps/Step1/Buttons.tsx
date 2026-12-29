import { useOpenTable, useOpenAllTable } from "hooks/zustand/ui";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { usePlanDuplicateState } from "../../helpers/usePlanDuplicateState";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { viewPlanAvailability } from "../../viewPlanAvailability";
import { viewPlanHintClass, viewPlanStatusClass } from "../../viewPlanChrome";

export default function Buttons({
  handleCancel,
  setVluchtnummer,
}: {
  handleCancel: () => void;
  setVluchtnummer: (vluchtnummer: string) => void;
}) {
  const { logStep, withLog, labels, content } = useWizardButtons("View plan");
  const {
    selectedPlan,
    setStep,
    setOmschrijving,
    setWaarnemer,
    setPiloot,
    setDatum,
    setGeplandeVliegduur,
    setTypeLuchtvaartuig,
    setAantalPassagiers,
    setDoelEnHoofdthema,
    setAanvullendeInfo,
    setClickedPoint,
    setClickedGeometry,
  } = useViewPlanState();
  const { setDuplicatedFlightPlan } = usePlanDuplicateState();
  const { setPointsTable, setGeometriesTable, setView } = useOpenTable();
  const { setOpenAllTable } = useOpenAllTable();
  const availability = viewPlanAvailability(selectedPlan);

  const submitStep1 = () => {
    if (!availability.canOpen) return;
    if (selectedPlan) {
      const date = selectedPlan.datum.split("T")[0];
      setStep(2);
      setVluchtnummer(selectedPlan.vluchtnummer);
      setOmschrijving(selectedPlan.omschrijving);
      setWaarnemer(selectedPlan.waarnemer);
      setPiloot(selectedPlan.piloot);
      setDatum(date);
      setGeplandeVliegduur(selectedPlan.vliegduur);
      setTypeLuchtvaartuig(selectedPlan.luchtvaartuig);
      setAantalPassagiers(Number(selectedPlan.passagiers));
      setDoelEnHoofdthema(selectedPlan.hoofdthema);
      setAanvullendeInfo(selectedPlan.aanvullende);
      setPointsTable(selectedPlan.points);
      setGeometriesTable(selectedPlan.geometries || []);
      setClickedPoint(-1);
      setClickedGeometry(null);
      setView("points");
      setOpenAllTable(false);
    }

    logStep("User clicked 'Next' button to open a flight plan");
  };

  const duplicateFlightPlan = () => {
    if (!selectedPlan || !availability.canDuplicate) return;
    const date = selectedPlan.datum.split("T")[0];
    setDuplicatedFlightPlan({ ...selectedPlan, datum: date });
    setStep(5);
    logStep("User clicked 'Duplicate' button");
  };

  return (
    <>
    {selectedPlan && availability.reason && (
      <p role="status" className={viewPlanStatusClass}>{availability.reason}</p>
    )}
    {selectedPlan && !availability.canDuplicate && (
      <p className={viewPlanHintClass}>Dupliceren kan alleen tijdens de voorbereiding.</p>
    )}
    <WizardButtonBar
      className=""
      buttons={[
        {
          label: content.common.dupliceren,
          onClick: duplicateFlightPlan,
          disabled: !availability.canDuplicate,
        },
        {
          label: labels.volgende,
          onClick: submitStep1,
          disabled: !availability.canOpen,
        },
        {
          label: labels.annuleren,
          onClick: withLog("User clicked 'Cancel' button", handleCancel),
        },
      ]}
    />
    </>
  );
}
