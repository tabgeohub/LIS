import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FiEdit2, FiMoreHorizontal, FiEye, FiPlus, FiTrash2 } from "react-icons/fi";
import { useMapViewState } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { useDeletePointState } from "../../state/useDeletePointState";
import type { EnrichedPointType } from "Types";

const iconButton =
  "grid size-9 shrink-0 place-items-center rounded-control text-text-muted hover:bg-primary-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export default function ActionButtons({ point }: { point: EnrichedPointType }) {
  const { setMainStep, setSelectedPoint, setSelectedPoints } = useDeletePointState();
  const { mapView, yellowGraphicsLayer, redGraphicsLayer } = useMapViewState();
  const btns = useContent().tools.aandachtspuntenVerwijderen.pointsList.btns;

  function open(step: "editSelectedPoint" | "deletePoint" | "viewPlans" | "addToPlan") {
    if (step === "viewPlans") {
      mapView?.graphics.removeAll();
      yellowGraphicsLayer?.removeAll();
      redGraphicsLayer?.removeAll();
      setSelectedPoints([]);
    } else {
      setSelectedPoints([point]);
    }
    setSelectedPoint(point);
    setMainStep(step);
  }

  return (
    <>
      <button type="button" className={iconButton} title={btns.aandachtspuntWijzigen}
        aria-label={btns.aandachtspuntWijzigen + " – " + point.omschrijving}
        onClick={() => open("editSelectedPoint")}>
        <FiEdit2 aria-hidden />
      </button>
      <Menu>
        <MenuButton className={iconButton} title="Meer acties" aria-label={"Meer acties – " + point.omschrijving}>
          <FiMoreHorizontal size={18} aria-hidden />
        </MenuButton>
        <MenuItems anchor="bottom end" modal={false}
          className="z-[100] w-60 max-w-[calc(100vw-16px)] rounded-card border border-shell-border bg-white p-1.5 text-sm text-text shadow-jubilation outline-none [--anchor-gap:4px]">
          <MenuItem>
            <button type="button" onClick={() => open("viewPlans")} className="point-menu-item">
              <FiEye aria-hidden />{btns.waarnemingenBekijken}
            </button>
          </MenuItem>
          <MenuItem>
            <button type="button" onClick={() => open("addToPlan")} className="point-menu-item">
              <FiPlus aria-hidden />Toevoegen aan vluchtplan
            </button>
          </MenuItem>
          <div className="my-1 border-t border-border" />
          <MenuItem>
            <button type="button" onClick={() => open("deletePoint")} className="point-menu-item text-danger">
              <FiTrash2 aria-hidden />{btns.aandachtspuntVerwijderen}
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>
    </>
  );
}
