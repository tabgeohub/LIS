import { useEffect, useMemo, useState } from "react";
import { FiAlertTriangle, FiFilter, FiSearch } from "react-icons/fi";
import { useUnPreparedPlans } from "api-hooks/flightPlans";
import { useAuth, useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import type { FlightPlanType } from "Types";
import {
  createPlanBoundingBoxGraphic,
  getFlightPlanPoints,
  PLAN_BOUNDING_BOX_SYMBOLS,
} from "@helpers/ArcGISHelpers/createPlanBoundingBoxGraphic";
import FlightPlanClickableRow from "./FlightPlanClickableRow";
import { FlightPlanPlaceholders } from "./FlightPlanListLoading";
import FlightPlanSummary from "./FlightPlanSummary";
import { flightPlanListCountClass } from "./flightPlanSummaryChrome";
import FlightPlanFilterPanel from "./FlightPlanFilterPanel";
import { usePlansFilterStore } from "hooks/filters/usePlansFilterStore";
import { panelBodyClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

type PickerProps = {
  selectedPlan: FlightPlanType | null;
  onSelect: (plan: FlightPlanType) => void;
  onNext: () => void;
  onCancel: () => void;
  warning?: string;
};

function usePlanOutline(
  layer: __esri.GraphicsLayer | null | undefined,
  plan: FlightPlanType | undefined,
  mode: "hover" | "click"
) {
  useEffect(() => {
    if (!layer || !plan) return;
    const graphic = createPlanBoundingBoxGraphic({
      points: getFlightPlanPoints(plan),
      symbolOptions: PLAN_BOUNDING_BOX_SYMBOLS[mode],
    });
    if (!graphic) return;
    layer.add(graphic);
    return () => {
      if (!layer.destroyed) layer.remove(graphic);
    };
  }, [layer, plan, mode]);
}

export default function FlightPlanPicker({
  selectedPlan,
  onSelect,
  onNext,
  onCancel,
  warning,
}: PickerProps) {
  const { user } = useAuth();
  const { common } = useContent();
  const { graphicsLayer, graphicsLayerHover } = useMapViewState();
  const { data, isPending, isError, refetch } = useUnPreparedPlans({
    regioId: user.role,
    userId: user.user_id,
  });
  const filters = usePlansFilterStore();
  const [search, setSearch] = useState("");
  const [openFilter, setOpenFilter] = useState(false);
  const [periodFilteredPlans, setPeriodFilteredPlans] = useState<
    FlightPlanType[] | null
  >(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const sourcePlans = periodFilteredPlans ?? data ?? [];
  const plans = useMemo(() => {
    const term = search.trim().toLowerCase();
    return sourcePlans.filter((plan) => {
      const name = plan.vluchtnummer.toLowerCase();
      return plan.id !== 0 && !name.includes("shape") && name.includes(term);
    });
  }, [sourcePlans, search]);

  const selected = plans.find((plan) => plan.id === selectedPlan?.id);
  const hovered = plans.find((plan) => plan.id === hoveredId);
  usePlanOutline(graphicsLayer, selected, "click");
  usePlanOutline(graphicsLayerHover, hovered === selected ? undefined : hovered, "hover");

  if (openFilter) {
    return (
      <div className={`min-h-0 flex-1 overflow-y-auto thin-scrollbar ${panelBodyClass}`}>
        <FlightPlanFilterPanel
          plans={data ?? []}
          filterText={filters.filterText}
          dateFrom={filters.dateFrom}
          setDateFrom={filters.setDateFrom}
          dateTo={filters.dateTo}
          setDateTo={filters.setDateTo}
          periodFilter={filters.periodFilter}
          setPeriodFilter={filters.setPeriodFilter}
          setOpenFilter={setOpenFilter}
          setFilteredPlans={setPeriodFilteredPlans}
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-shell-ribbon">
      <div className="shrink-0 border-b border-border bg-white px-3 pb-1.5 pt-2">
        <div className="flex items-center gap-1.5">
          <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-control border border-border px-2 focus-within:border-primary">
            <FiSearch aria-hidden className="shrink-0 text-text-muted" />
            <input
              type="search"
              aria-label="Zoek een vluchtplan"
              placeholder="Zoek een vluchtplan..."
              value={search}
              onChange={(event) => {
                setHoveredId(null);
                setSearch(event.target.value);
              }}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </label>
          <button
            type="button"
            title={common.kaartfilter}
            aria-label={common.kaartfilter}
            className="grid size-9 place-items-center rounded-control text-text-muted hover:bg-primary-muted hover:text-primary"
            onClick={() => setOpenFilter(true)}
          >
            <FiFilter aria-hidden />
          </button>
        </div>
        <p role="status" className={flightPlanListCountClass}>
          {!isPending && !isError && (
            <>{plans.length} {plans.length === 1 ? "resultaat" : "resultaten"}</>
          )}
        </p>
      </div>

      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto !gap-1.5">
        {isPending && <FlightPlanPlaceholders />}
        {isError && (
          <div role="alert" className="p-3 text-center text-sm text-text-muted">
            Vluchtplannen laden is niet gelukt.
            <button type="button" className="quiet-button" onClick={() => refetch()}>
              Opnieuw proberen
            </button>
          </div>
        )}
        {!isPending && !isError && !plans.length && (
          <p className="p-4 text-center text-sm text-text-muted">
            {search.trim() ? "Geen vluchtplannen gevonden." : "Geen vluchtplannen beschikbaar."}
          </p>
        )}
        {plans.map((plan) => (
          <FlightPlanClickableRow
            key={plan.id}
            compact
            selected={plan === selected}
            onMouseEnter={() => setHoveredId(plan.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onSelect(plan)}
          >
            <FlightPlanSummary plan={{ vluchtnummer: plan.vluchtnummer, datum: plan.datum }} />
          </FlightPlanClickableRow>
        ))}
      </div>

      {warning && (
        <p className="flex shrink-0 items-start gap-2 border-t border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-sm leading-[22px] text-[#78350F]">
          <FiAlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {warning}
        </p>
      )}
      <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-border bg-white p-2">
        <button type="button" onClick={onCancel} className="quiet-button">
          {common.annuleren}
        </button>
        <button type="button" disabled={!selected || isError} onClick={onNext} className="primary-button">
          {common.volgende}
        </button>
      </div>
    </div>
  );
}
