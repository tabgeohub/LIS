/* eslint-disable react-hooks/exhaustive-deps */
import { useSearchKeyword } from "hooks/zustand/ui";
import { useCallback, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { TfiMoreAlt } from "react-icons/tfi";
import { BsTextParagraph } from "react-icons/bs";
import { CgClose } from "react-icons/cg";
import { TbMapPin, TbRoute } from "react-icons/tb";
import GroupFunctions from "./Functions/GroupFunctions";
import ListPointFunctions from "./Functions/ListPointsFunctions";
import { EnrichedPointType, FlightPlanType } from "Types";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useOpenSearchedTab } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useDismissOnOutsidePress } from "./shared/useDismissOnOutsidePress";

export default function SearchedResults({
  setFase,
  flightPlansData,
  pointsData,
  setTarget,
}: {
  setFase: (value: string) => void;
  flightPlansData: FlightPlanType[];
  pointsData: EnrichedPointType[];
  setTarget: (value: string) => void;
}) {
  const logAction = useLogAction();

  const [openListFlightDiv, setOpenListFlightDiv] = useState(false);
  const [openListPointDiv, setOpenListPointDiv] = useState(false);
  const [openListDiv, setOpenListDiv] = useState(false);
  const closeListDiv = useCallback(() => setOpenListDiv(false), []);
  const closeListFlightDiv = useCallback(() => setOpenListFlightDiv(false), []);
  const closeListPointDiv = useCallback(() => setOpenListPointDiv(false), []);
  const listMenu = useDismissOnOutsidePress(openListDiv, closeListDiv);
  const flightMenu = useDismissOnOutsidePress(
    openListFlightDiv,
    closeListFlightDiv
  );
  const pointMenu = useDismissOnOutsidePress(
    openListPointDiv,
    closeListPointDiv
  );

  const { searchKeyword } = useSearchKeyword();

  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSearchedTab } = useOpenSearchedTab();
  const { setSelectedTab } = useTabState();

  const totalResults =
    (flightPlansData?.length || 0) + (pointsData?.length || 0);

  const closeSearch = () => {
    setSelectedBottomTab("Kaartlagenlijst");
    setOpenSearchedTab(false);
    setSelectedTab("none");
  };

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-shell-ribbon">
      <div className="relative flex min-h-12 items-center justify-center border-b border-border bg-white px-20 py-2 text-sm font-semibold text-shell-text">
        <div className="break-words text-center">
          ZoekResultaten: {searchKeyword} {`( ${totalResults} )`}
        </div>
        <div className="absolute right-2 top-1 flex gap-1">
          <button
            ref={listMenu.triggerRef}
            type="button" aria-label="Zoekresultaten acties" aria-expanded={openListDiv}
            className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={() => setOpenListDiv(!openListDiv)}
          >
            <BsTextParagraph className="size-5" aria-hidden />
          </button>

          <button
            type="button" aria-label="Zoekresultaten sluiten"
            className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={closeSearch}
          >
            <CgClose className="size-5" aria-hidden />
          </button>
        </div>

        {openListDiv && (
          <div ref={listMenu.menuRef}>
            <ListPointFunctions
              setFase={(value) => {
                if (value === "buffer") setTarget("");
                setFase(value);
              }}
              pointsData={pointsData}
              flightPlansData={flightPlansData}
            />
          </div>
        )}
      </div>

      {flightPlansData?.length > 0 && (
        <div className="flight-plan-card relative mx-3 mt-3 items-center gap-3 p-3">
          <div className="flex min-w-0 flex-1 items-center gap-3 text-sm font-semibold text-shell-text">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary-muted text-primary"><TbRoute className="size-5" aria-hidden /></span>
            <div className="text-sm">({flightPlansData.length}) Vluchtplan</div>
          </div>

          <div className="flex items-center gap-1">
            <button type="button" aria-label="Vluchtplan openen" className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                onClick={() => {
                  setTarget("flightPlans");
                  setFase("flightPlans");

                  logAction({
                    message:
                      "User clicked right chevron icon to open flight plans list",
                    step: "Searched results",
                  });
                }}>
              <IoIosArrowForward aria-hidden />
            </button>
            <button ref={flightMenu.triggerRef} type="button" aria-label="Vluchtplan acties" aria-expanded={openListFlightDiv} className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onClick={() => {
                setOpenListFlightDiv(!openListFlightDiv);
                setOpenListPointDiv(false);
                setTarget("flightPlans");

                logAction({
                  message:
                    "User clicked 3 dots icon to open drop down of flight plans",
                  step: "Searched results",
                });
              }}>
            <TfiMoreAlt aria-hidden />
            </button>
          </div>

          {openListFlightDiv && (
            <div
              ref={flightMenu.menuRef}
              className="absolute right-1 top-full z-50 w-[min(360px,calc(100%-8px))]"
            >
              <GroupFunctions
                setFase={setFase}
                target="flightPlans"
                pointsData={pointsData}
                flightPlansData={flightPlansData}
              />
            </div>
          )}
        </div>
      )}

      {pointsData?.length > 0 && (
        <div className="flight-plan-card relative mx-3 mt-3 items-center gap-3 p-3">
          <div className="flex min-w-0 flex-1 items-center gap-3 text-sm font-semibold text-shell-text">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary-muted text-primary"><TbMapPin className="size-5" aria-hidden /></span>
            <div className="text-sm">({pointsData.length}) Aandachtspunten</div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Aandachtspunten openen" className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                onClick={() => {
                  setTarget("points");
                  setFase("points");

                  logAction({
                    message:
                      "User clicked right chevron icon to open points list",
                    step: "Searched results",
                  });
                }}>
              <IoIosArrowForward aria-hidden />
            </button>
            <button ref={pointMenu.triggerRef} type="button" aria-label="Aandachtspunten acties" aria-expanded={openListPointDiv} className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onClick={() => {
                setOpenListPointDiv(!openListPointDiv);
                setOpenListFlightDiv(false);
                setTarget("points");

                logAction({
                  message:
                    "User clicked 3 dots icon to open drop down of points",
                  step: "Searched results",
                });
              }}>
            <TfiMoreAlt aria-hidden />
            </button>
          </div>

          {openListPointDiv && (
            <div
              ref={pointMenu.menuRef}
              className="absolute right-1 top-full z-50 w-[min(360px,calc(100%-8px))]"
            >
              <GroupFunctions
                setFase={setFase}
                target="points"
                pointsData={pointsData}
                flightPlansData={flightPlansData}
              />
            </div>
          )}
        </div>
      )}
      {totalResults === 0 && <p role="status" className="p-4 text-center text-sm text-shell-label">Geen zoekresultaten gevonden.</p>}
    </div>
  );
}
