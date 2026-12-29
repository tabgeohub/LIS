import { useCallback, useState } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import DropDown from "./DropDown";
import { FlightPlanType } from "Types";
import { useDismissOnOutsidePress } from "../../shared/useDismissOnOutsidePress";

export default function Header({
  flightPlan,
  setFlightPlanDetails,
  onRemove,
}: {
  flightPlan: FlightPlanType;
  setFlightPlanDetails: (value: boolean) => void;
  onRemove: () => void;
}) {
  const [openDropDown, setOpenDropDown] = useState(false);
  const closeDropDown = useCallback(() => setOpenDropDown(false), []);
  const menu = useDismissOnOutsidePress(openDropDown, closeDropDown);

  return (
    <div className="relative flex min-h-12 items-center justify-center border-b border-border bg-white px-12 py-2">
      <p className="break-words text-center text-sm font-semibold text-shell-text">{flightPlan?.vluchtnummer}</p>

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
        <button type="button" aria-label="Vorige" onClick={() => setFlightPlanDetails(false)} className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <IoIosArrowBack className="size-5" aria-hidden />
        </button>
      </div>

      {openDropDown && (
        <div ref={menu.menuRef}>
          <DropDown flightPlan={flightPlan} onRemove={onRemove} />
        </div>
      )}
    </div>
  );
}
