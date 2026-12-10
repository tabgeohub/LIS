import { useContent } from "hooks/useContent";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";

export default function NoneAction() {
  const { selectedPlan } = useFinishedPlansState();

  const content = useContent();
  const hints = content.nabewerking.vluchtenZoeken.step2.hints;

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

      <div className="space-y-lis-row text-[12px] leading-relaxed text-text-muted">
        <p>{hints.hint1}</p>
        <p>{hints.hint2}</p>
        <p>{hints.hint3}</p>
        <p>{hints.hint4}</p>
        <p>{hints.hint5}</p>
      </div>
    </div>
  );
}
