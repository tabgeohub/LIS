import type { ReactNode } from "react";
import PlanInformationFields from "Components/Common/PlanInformationFields";
import type { PlanInformationProps } from "Components/Common/planInformationProps";
import { goBackFromPlanInformation } from "Components/Common/goBackFromPlanInformation";
import { formatPlanSpoedLabel } from "Components/Common/formatPlanSpoedLabel";
import ScrollButtonsLayout from "./ScrollButtonsLayout";

type PlanInformationPanelProps = PlanInformationProps & {
  layout?: "plain" | "scroll";
  children?: ReactNode;
};

export function PlanInformationPanel({
  selectedPlan,
  setSelectedPlan,
  setStep,
  layout = "plain",
  children,
}: PlanInformationPanelProps) {
  const fields = (
    <PlanInformationFields
      plan={selectedPlan}
      urgentValue={formatPlanSpoedLabel(selectedPlan.spoed)}
    />
  );

  const backButton = (
    <button
      type="button"
      onClick={() => goBackFromPlanInformation(setStep, setSelectedPlan)}
      className="secondary-button mr-auto"
    >
      Vorige
    </button>
  );

  if (layout === "scroll") {
    return (
      <ScrollButtonsLayout buttons={<>{backButton}</>}>
        <div className="space-y-lis-section p-lis-section pt-10">
          {fields}
          {children}
        </div>
      </ScrollButtonsLayout>
    );
  }

  return (
    <div className="space-y-lis-section p-lis-section">
      {fields}
      <div className="!mt-lis-section flex flex-wrap items-center gap-x-lis-row gap-y-lis-row">
        {backButton}
        <button type="button" className="secondary-button">
          Annuleren
        </button>
      </div>
    </div>
  );
}
