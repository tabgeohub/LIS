import { useContent } from "hooks/useContent";
import { FlightPlanTemplate } from ".";
import { useMemo, useState } from "react";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { FiSearch } from "react-icons/fi";
import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { flightPlanCreateSearchClass } from "../../../flightPlanCreateChrome";

export default function Fase2({
  setFase,
  flightTemplate,
  setSelectedTemplate,
}: {
  setFase: (value: number) => void;
  flightTemplate: FlightPlanTemplate[];
  setSelectedTemplate: (value: FlightPlanTemplate) => void;
}) {
  const [filterTerm, setFilterTerm] = useState("");
  const content = useContent();

  const filteredTemplates = useMemo(() => {
    return flightTemplate?.filter((plan) =>
      plan.name.toLowerCase().includes(filterTerm.toLowerCase())
    );
  }, [flightTemplate, filterTerm]);

  return (
    <ScrollButtonsLayout
      buttons={
        <button
          type="button"
          className="secondary-button mr-auto"
          onClick={() => setFase(1)}
        >
          {content.common.vorige}
        </button>
      }
      className="h-[100%]"
    >
      <div className="shrink-0 border-b border-border bg-white px-3 pb-1.5 pt-2">
        <label className={flightPlanCreateSearchClass}>
          <FiSearch aria-hidden className="shrink-0 text-shell-caption" />
          <input
            type="search"
            aria-label="Zoek naar een template"
            placeholder="Zoek naar een template"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            value={filterTerm}
            onChange={(e) => setFilterTerm(e.target.value)}
          />
        </label>
      </div>

      {filteredTemplates?.length === 0 && (
        <p className="p-4 text-center text-sm text-slate-500">
          {content.voorbereiding.vluchtAanmaken.step1.text2}
        </p>
      )}

      <div className="flight-plan-list thin-scrollbar !gap-1.5">
        {filteredTemplates?.map((plan) => (
          <FlightPlanClickableRow
            key={plan.id ?? plan.name}
            compact
            selected={false}
            onMouseEnter={() => undefined}
            onMouseLeave={() => undefined}
            onClick={() => {
              setFase(3);
              setSelectedTemplate(plan);
            }}
          >
            <FlightPlanSummary
              plan={{ vluchtnummer: plan.name }}
              count={
                (plan.points?.length ?? 0) + (plan.geometries?.length ?? 0)
              }
            />
          </FlightPlanClickableRow>
        ))}
      </div>
    </ScrollButtonsLayout>
  );
}
