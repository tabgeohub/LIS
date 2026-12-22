import { useTabState } from "hooks/zustand/ui";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import type { Geometry } from "hooks/features";

type Props = {
  selectedGeometry: Geometry | null;
  onEditClick: (geometry: Geometry) => void;
  onDeleteClick: (geometry: Geometry) => void;
};

export default function Buttons({
  selectedGeometry,
  onEditClick,
  onDeleteClick,
}: Props) {
  const { labels } = useWizardButtons("Edit geometry");
  const { setSelectedTab } = useTabState();
  const hasSelection = selectedGeometry !== null;

  return (
    <WizardButtonBar
      className="flex w-full flex-wrap items-center gap-x-2"
      buttons={[
        {
          label: labels.annuleren,
          align: "start",
          onClick: () => setSelectedTab("none"),
        },
        {
          label: "Bewerken",
          variant: "secondary",
          disabled: !hasSelection,
          onClick: () => {
            if (selectedGeometry) onEditClick(selectedGeometry);
          },
        },
        {
          label: "Verwijderen",
          variant: "danger",
          disabled: !hasSelection,
          onClick: () => {
            if (selectedGeometry) onDeleteClick(selectedGeometry);
          },
        },
      ]}
    />
  );
}
