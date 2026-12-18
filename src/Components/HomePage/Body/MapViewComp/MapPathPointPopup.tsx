import { motion } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import type { PathPointType } from "hooks/zustand/ui";
import { PopupDetailsBody } from "./PopupDetailsBody";
import {
  mapFloatingPanelClass,
  mapPopupCloseClass,
  mapPopupHeaderClass,
} from "./mapChromeStyles";
import { lisFadeRight } from "@helpers/motion/lisMotion";

export function MapPathPointPopup(input: {
  selectedPathPoint: PathPointType | null;
  setSelectedPathPoint: (point: PathPointType | null) => void;
}) {
  if (!input.selectedPathPoint) return null;
  return (
    <PopupDetails
      selectedPathPoint={input.selectedPathPoint}
      onClose={() => input.setSelectedPathPoint(null)}
    />
  );
}

function PopupDetails(input: {
  selectedPathPoint: PathPointType;
  onClose: () => void;
}) {
  return (
    <motion.div
      {...lisFadeRight}
      style={{ overflowY: "auto" }}
      className={`absolute right-14 top-3 z-50 w-[220px] max-w-[calc(100%-4.5rem)] max-h-[calc(100%-1rem)] overflow-y-auto ${mapFloatingPanelClass}`}
    >
      <PopupDetailsHeader onClose={input.onClose} />
      <div className="px-3 pb-3">
        <PopupDetailsBody point={input.selectedPathPoint} />
      </div>
    </motion.div>
  );
}

function PopupDetailsHeader(input: { onClose: () => void }) {
  return (
    <div className={mapPopupHeaderClass}>
      <p className="text-sm font-semibold text-text">Padpuntdetails</p>
      <button
        type="button"
        onClick={input.onClose}
        className={mapPopupCloseClass}
        aria-label="Sluiten"
      >
        <IoCloseOutline className="text-lg" aria-hidden />
      </button>
    </div>
  );
}
