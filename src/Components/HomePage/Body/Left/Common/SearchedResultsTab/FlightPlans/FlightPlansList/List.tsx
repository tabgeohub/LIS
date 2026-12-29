import { IoIosArrowForward } from "react-icons/io";
import { TfiMoreAlt } from "react-icons/tfi";
import ClickedPlan from "./ClickedPlan";
import { FlightPlanType } from "Types";
import { useMapViewState } from "hooks/zustand/ui";
import { FaStar } from "react-icons/fa6";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import useLogAction from "hooks/useLogAction";
import {
  addPlanStarGraphic,
  removePlanStarGraphics,
} from "@helpers/ArcGISHelpers/planStarGraphics";
import {
  clearHoveredFlightPlanFromOriginalMap,
  useHoverFlightPlanFromOriginalMap,
} from "hooks/hover-click/planHoverClickHandlers";

export default function List({
  flightPlansData,
  originalGraphicsMap,
  setFlightPlanDetails,
  setClickedPointPosition,
  popupRef,
  clickedPointPosition,
  flightPlan,
  setFlightPlan,
  starredPlans,
  setStarredPlans,
}: {
  flightPlansData: FlightPlanType[];
  originalGraphicsMap: React.MutableRefObject<Map<string, __esri.Graphic>>;
  setFlightPlanDetails: (value: boolean) => void;
  setClickedPointPosition: (value: { top: number; left: number }) => void;
  popupRef: React.MutableRefObject<HTMLDivElement | null>;
  clickedPointPosition: {
    top: number;
    left: number;
  };
  flightPlan: FlightPlanType | null;
  setFlightPlan: (value: FlightPlanType | null) => void;
  starredPlans: FlightPlanType[];
  setStarredPlans: (
    value: FlightPlanType[] | ((prev: FlightPlanType[]) => FlightPlanType[])
  ) => void;
}) {
  const logAction = useLogAction();

  const { graphicsLayerHover, mapView, graphicsLayer, redGraphicsLayer } =
    useMapViewState();

  const HoveredPlan = useHoverFlightPlanFromOriginalMap(originalGraphicsMap);


  const handleMouseLeave = (plan: FlightPlanType) => {
    clearHoveredFlightPlanFromOriginalMap({
      plan,
      graphicsLayerHover,
      graphicsLayer,
      originalGraphicsMap,
    });
  };

  const toggleStarPlan = (plan: FlightPlanType) => {
    if (!mapView || !redGraphicsLayer) return;

    const alreadyStarred = starredPlans.find((p) => p.id === plan.id);

    if (alreadyStarred) {
      setStarredPlans((prev) => prev.filter((p) => p.id !== plan.id));
      removePlanStarGraphics(plan.id, redGraphicsLayer);

      logAction({
        message: "User unstarred a flight plan",
        newData: {
          vluchtnummer: plan.vluchtnummer,
          planId: plan.id,
        },
      });
    } else {
      setStarredPlans((prev) => [...prev, plan]);
      addPlanStarGraphic({ plan, layer: redGraphicsLayer, variant: "search" });

      logAction({
        message: "User starred a flight plan",
        newData: {
          vluchtnummer: plan.vluchtnummer,
          planId: plan.id,
        },
      });
    }
  };

  return (
    <div className="flight-plan-list thin-scrollbar relative min-h-0 flex-1 overflow-y-auto text-sm text-shell-text">
      {flightPlansData.map((plan) => {
        const isStarred = starredPlans.some((p) => p.id === plan.id);
        return (
          <div className="flight-plan-card flex-col p-3"
            key={plan.id}
            onMouseEnter={() => HoveredPlan(plan)}
            onMouseLeave={() => handleMouseLeave(plan)}
          >
            <div className="flex w-full items-start gap-2">
              <button type="button" aria-label={isStarred ? "Selectie opheffen" : "Selecteren"} aria-pressed={isStarred}
                className="grid size-9 shrink-0 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStarPlan(plan);
                }}>
                <FaStar aria-hidden
                  className={`size-5 ${
                    isStarred ? "text-primary" : "text-shell-caption"
                  }`}
                />
              </button>
              <FlightPlanSummary plan={plan} />

              <div className="flex shrink-0 items-center gap-1 text-shell-label">
                <button type="button" aria-label="Details bekijken" className="grid size-9 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    onClick={() => {
                      setFlightPlanDetails(true);
                      setFlightPlan(plan);
                      graphicsLayer?.removeAll();
                      graphicsLayerHover?.removeAll();

                      logAction({
                        message:
                          "User clicked right arrow icon to open flight plan details",
                        newData: {
                          vluchtnummer: plan.vluchtnummer,
                          planId: plan.id,
                        },
                      });
                    }}>
                  <IoIosArrowForward aria-hidden />
                </button>
                <button type="button" aria-label="Meer acties" className="grid size-9 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  onClick={(e) => {
                    setFlightPlan(plan);

                    const rect = e.currentTarget.getBoundingClientRect();

                    setClickedPointPosition({
                      top: rect.bottom,
                      left: rect.left,
                    });

                    logAction({
                      message:
                        "User clicked 3 dots icon to open drop down list",
                      newData: {
                        vluchtnummer: plan.vluchtnummer,
                        planId: plan.id,
                      },
                    });
                  }}>
                  <TfiMoreAlt aria-hidden />
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {clickedPointPosition && (
        <div
          ref={popupRef}
          className="fixed z-50 max-h-[min(55vh,400px)] w-[min(360px,calc(100vw-16px))] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation thin-scrollbar"
          style={{
            top: Math.max(8, Math.min(clickedPointPosition.top, window.innerHeight - 180)),
            left: Math.max(8, Math.min(clickedPointPosition.left - 320, window.innerWidth - 368)),
          }}
        >
          <ClickedPlan flightPlan={flightPlan!} />
        </div>
      )}
    </div>
  );
}
