import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";

/** Shared Vorige / Volgende / Annuleren bar for AddToPlan step buttons. */
export function AddToPlanWizardButtonBar(props: {
  onBack: () => void;
  onNext: () => void;
  onCancel: () => void;
  className?: string;
}) {
  return (
    <WizardButtonBar
      className={
        props.className ??
        "flex w-full flex-wrap items-center justify-end gap-2"
      }
      buttons={[
        { label: "Vorige", onClick: props.onBack },
        { label: "Volgende", onClick: props.onNext },
        { label: "Annuleren", onClick: props.onCancel },
      ]}
    />
  );
}
