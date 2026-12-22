import { useContent } from "hooks/useContent";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";

export default function NoneAction() {
  const { selectedPlan } = useFinishedPlansState();

  const content = useContent();
  const hints = content.nabewerking.vluchtenZoeken.step2.hints;
  usePanelHelp([hints.hint1, hints.hint2, hints.hint3, hints.hint4, hints.hint5]);

  return (
    <div className="p-3">
      <div className="flight-plan-card p-3">
        {selectedPlan && (
          <FlightPlanSummary
            plan={{
              ...selectedPlan,
              omschrijving:
                selectedPlan.omschrijving?.trim() === selectedPlan.vluchtnummer?.trim()
                  ? ""
                  : selectedPlan.omschrijving,
            }}
            count={(selectedPlan.points_data?.length ?? 0) + (selectedPlan.geometries?.length ?? 0)}
          />
        )}
      </div>
    </div>
  );
}
