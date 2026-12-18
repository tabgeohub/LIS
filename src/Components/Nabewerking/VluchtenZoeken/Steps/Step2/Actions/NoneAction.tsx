import { useContent } from "hooks/useContent";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

export default function NoneAction() {
  const { selectedPlan } = useFinishedPlansState();

  const content = useContent();
  const hints = content.nabewerking.vluchtenZoeken.step2.hints;
  usePanelHelp([hints.hint1, hints.hint2, hints.hint3, hints.hint4, hints.hint5]);

  return (
    <div className="space-y-lis-section">
      <div className="rounded-control border border-border bg-surface px-lis-section py-lis-row">
        <p className="text-[12px] font-semibold text-text">
          {selectedPlan?.omschrijving}
        </p>
        {selectedPlan?.vluchtnummer ? (
          <p className="mt-1 text-[11px] text-text-muted">
            {selectedPlan.vluchtnummer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
