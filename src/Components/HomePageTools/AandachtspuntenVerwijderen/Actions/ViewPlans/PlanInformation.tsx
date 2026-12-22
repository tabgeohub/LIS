import type { PlanInformationProps } from "Components/Common/planInformationProps";
import PlanInformationFields from "Components/Common/PlanInformationFields";
import { formatPlanSpoedLabel } from "Components/Common/formatPlanSpoedLabel";
import { goBackFromPlanInformation } from "Components/Common/goBackFromPlanInformation";
import { useDeletePointState } from "../../state/useDeletePointState";

export default function PlanInformation(props: PlanInformationProps) {
  const { setMainStep } = useDeletePointState();
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <div className="space-y-3 rounded-lg border border-shell-border bg-white p-3 [&>div]:flex [&>div]:flex-col [&>div]:items-stretch [&>div]:gap-1 [&_p]:text-sm [&_input]:text-sm">
          <PlanInformationFields plan={props.selectedPlan} urgentValue={formatPlanSpoedLabel(props.selectedPlan.spoed)} />
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2 border-t border-shell-border bg-white p-3">
        <button type="button" className="secondary-button mr-auto" onClick={() => goBackFromPlanInformation(props.setStep, props.setSelectedPlan)}>Vorige</button>
        <button type="button" className="secondary-button" onClick={() => setMainStep("main")}>Annuleren</button>
      </div>
    </div>
  );
}
