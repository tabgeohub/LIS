import { useTabState } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { useDeleteFlightPlan } from "Components/Voorbereiding/RemoveFlightPlan/useDeleteFlightPlan";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import type { FlightPlanType } from "Types";

export default function Buttons({ visiblePlans }: { visiblePlans: FlightPlanType[] | undefined }) {
  const { withLog, labels } = useWizardButtons("Remove flight plan");
  const { setSelectedTab } = useTabState();
  const { graphicsLayer, graphicsLayerHover } = useMapViewState();
  const { setOpenDeleteModal, selectedPlan } = useDeleteFlightPlan();
  const selectionVisible = !!selectedPlan && !!visiblePlans?.some((plan) => plan.id === selectedPlan.id);

  return (
    <WizardButtonBar
      className=""
      buttons={[
        {
          label: labels.volgende,
          onClick: withLog("User clicked 'Next' button", () => {
            if (selectionVisible) setOpenDeleteModal(true);
          }),
          disabled: !selectionVisible,
        },
        {
          label: labels.annuleren,
          onClick: withLog("User clicked 'Cancel' button", () => {
            setSelectedTab("none");
            graphicsLayer?.removeAll();
            graphicsLayerHover?.removeAll();
          }),
        },
      ]}
    />
  );
}
