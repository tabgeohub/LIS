import { useMemo } from "react";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { useContent } from "hooks/useContent";
import FlightPlanClickableRow from "Components/Common/FlightPlanClickableRow";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import {
  viewPlanSearchClass,
  viewPlanSearchIconClass,
} from "../../../viewPlanChrome";

type Point = { id: number; omschrijving: string };
type ItemModel = { id: number; title: string; points: Point[] };

export default function PlansList({
  items,
  onSelect,
}: {
  items: ItemModel[];
  onSelect: (id: number) => void;
}) {
  const { selectedPlan } = useViewPlanState();
  const content = useContent();
  const [filter, setFilter] = useState("");

  const visible = useMemo(
    () =>
      items
        .filter((item) => item.id !== selectedPlan?.id)
        .filter((item) =>
          item.title.toLowerCase().includes(filter.toLowerCase())
        ),
    [items, selectedPlan?.id, filter]
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-border bg-white px-3 pb-1.5 pt-2">
        <label className={viewPlanSearchClass}>
          <FiSearch aria-hidden className={viewPlanSearchIconClass} />
          <input
            type="search"
            aria-label={
              content.voorbereiding.addPointsFromPlan.placeholders.filterPlans
            }
            placeholder={
              content.voorbereiding.addPointsFromPlan.placeholders.filterPlans
            }
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </label>
        <p role="status" className="mt-1.5 text-right text-sm leading-[22px] tabular-nums text-shell-label">
          {visible.length} {visible.length === 1 ? "resultaat" : "resultaten"}
        </p>
      </div>
      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto !gap-1.5">
        {visible.map((item) => (
          <FlightPlanClickableRow
            key={item.id}
            compact
            selected={false}
            onMouseEnter={() => undefined}
            onMouseLeave={() => undefined}
            onClick={() => onSelect(item.id)}
          >
            <FlightPlanSummary
              plan={{ vluchtnummer: item.title }}
              count={item.points.length}
            />
          </FlightPlanClickableRow>
        ))}
      </div>
    </div>
  );
}
