import { useMapViewState } from "hooks/zustand/ui";
import { useCallback, useState } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { FlightPlanType } from "Types";
import DropDown from "./DropDown";
import { useDismissOnOutsidePress } from "../../shared/useDismissOnOutsidePress";

export default function Header({
  flightPlansData,
  setFase,
  starredPlans,
  setStarredPlans,
}: {
  flightPlansData: FlightPlanType[];
  setFase: (value: string) => void;
  starredPlans: FlightPlanType[];
  setStarredPlans: (value: FlightPlanType[]) => void;
}) {
  const { graphicsLayerHover, graphicsLayer } = useMapViewState();

  const [openDropDown, setOpenDropDown] = useState(false);
  const closeDropDown = useCallback(() => setOpenDropDown(false), []);
  const menu = useDismissOnOutsidePress(openDropDown, closeDropDown);

  return (
    <div className="relative flex min-h-12 items-center justify-center border-b border-border bg-white px-12 py-2 text-sm font-semibold text-shell-text">
      <div>Vluchtplans: ({flightPlansData.length})</div>

      <div className="gap-x-2 absolute right-2 top-1">
        <button
          ref={menu.triggerRef}
          onClick={() => setOpenDropDown(!openDropDown)}
          type="button" aria-label="Vluchtplan acties" aria-expanded={openDropDown}
          className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <BsTextParagraph className="size-5" aria-hidden />
        </button>
      </div>

      <div className="gap-x-2 absolute left-2 top-1">
        <button type="button" aria-label="Vorige" className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={() => {
              setFase("all");
              graphicsLayer?.removeAll();
              graphicsLayerHover?.removeAll();
            }}>
          <IoIosArrowBack className="size-5" aria-hidden />
        </button>
      </div>

      {openDropDown && (
        <div ref={menu.menuRef}>
          <DropDown
            starredPlans={starredPlans}
            setStarredPlans={setStarredPlans}
            flightPlansData={flightPlansData}
            setFase={setFase}
          />
        </div>
      )}
    </div>
  );
}
