import { useTabState } from "hooks/zustand/ui";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { WIZARD_BUTTON_BAR_CLASS } from "Components/Common/Wizard/wizardButtonBarClass";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";

export default function Buttons() {
  const { labels } = useWizardButtons("Toevoegen kaartlagen - Step 1");
  const { setSelectedTab } = useTabState();

  return (
    <WizardButtonBar
      className={WIZARD_BUTTON_BAR_CLASS}
      buttons={[
        { label: "Zoeken", onClick: () => {}, variant: "primary" },
        {
          label: labels.annuleren,
          onClick: () => setSelectedTab("none"),
          variant: "quiet",
        },
      ]}
    />
  );
}
