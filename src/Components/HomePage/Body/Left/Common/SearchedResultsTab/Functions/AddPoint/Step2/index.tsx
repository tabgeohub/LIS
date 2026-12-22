import { useMemo, useState } from "react";
import Buttons from "./Buttons";
import { EnrichedPointType, FlightPlanType } from "Types";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { FiSearch } from "react-icons/fi";

export default function Step2({
  setStep,
  setFase,
  flightPlansData,
  pointsData,
}: {
  setStep: (value: number) => void;
  setFase: (value: string) => void;
  flightPlansData: FlightPlanType[];
  pointsData: EnrichedPointType[];
}) {
  const [filter, setFilter] = useState<string>("");
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  usePanelHelp("Selecteer een vluchtplan");
  const filteredPlans = useMemo(() => {
    const term = filter.trim().toLocaleLowerCase("nl");
    return flightPlansData.filter((plan) =>
      (plan.vluchtnummer || "").toLocaleLowerCase("nl").includes(term)
    );
  }, [filter, flightPlansData]);
  const selectedPlan = flightPlansData.find((plan) => plan.id === selectedPlanId);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-shell-border bg-white p-3">
        <label className="flex min-h-11 items-center gap-2 rounded-control border border-shell-border px-3 focus-within:border-primary">
        <FiSearch className="size-5 shrink-0 text-shell-caption" aria-hidden />
        <input
          className="min-w-0 flex-1 bg-transparent text-sm text-shell-text outline-none"
          type="search"
          aria-label="Filter resultaten"
          placeholder="filter resultaten"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        </label>
        <p role="status" className="mt-2 text-sm text-shell-label">{filteredPlans.length} {filteredPlans.length === 1 ? "vluchtplan" : "vluchtplannen"}</p>
      </div>
      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto p-3">
        {filteredPlans.length === 0 && (
          <p className="rounded-lg border border-shell-border bg-white p-4 text-sm text-shell-label">
            {filter.trim() ? "Geen vluchtplannen gevonden." : "Geen vluchtplannen in de zoekresultaten."}
          </p>
        )}
        {filteredPlans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            data-selected={plan.id === selectedPlanId}
            aria-pressed={plan.id === selectedPlanId}
            className="flight-plan-card group w-full p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={() => setSelectedPlanId(plan.id)}
          >
            <FlightPlanSummary plan={{ vluchtnummer: plan.vluchtnummer, datum: plan.datum }} />
          </button>
        ))}
      </div>
      {selectedPlan && <p className="shrink-0 break-words border-t border-shell-border bg-white px-3 pt-2 text-sm text-shell-label">Geselecteerd: <strong className="text-shell-text">{selectedPlan.vluchtnummer}</strong></p>}
      <Buttons
        setStep={setStep}
        setFase={setFase}
        selectedPlan={selectedPlan}
        pointsData={pointsData}
      />
    </div>
  );
}
