import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import type { PathPointType } from "hooks/zustand/ui";
import { PopupDetailsBody } from "./PopupDetailsBody";
import {
  pathPointDetailsBodyClass,
  pathPointDetailsCloseClass,
  pathPointDetailsHeaderClass,
  pathPointDetailsPanelClass,
  pathPointDetailsTitleClass,
} from "./pathPointDetailsChrome";
import { shouldStackPathPointDetailRows } from "./shouldStackPathPointDetailRows";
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
  const panelRef = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const update = () =>
      setStacked(shouldStackPathPointDetailRows(panel.clientWidth));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      {...lisFadeRight}
      ref={panelRef}
      className={pathPointDetailsPanelClass}
      role="dialog"
      aria-labelledby="padpuntdetails-title"
    >
      <PopupDetailsHeader onClose={input.onClose} />
      <div className={pathPointDetailsBodyClass}>
        <PopupDetailsBody point={input.selectedPathPoint} stacked={stacked} />
      </div>
    </motion.div>
  );
}

function PopupDetailsHeader(input: { onClose: () => void }) {
  return (
    <div className={pathPointDetailsHeaderClass}>
      <p id="padpuntdetails-title" className={pathPointDetailsTitleClass}>
        Padpuntdetails
      </p>
      <button
        type="button"
        onClick={input.onClose}
        className={pathPointDetailsCloseClass}
        aria-label="Sluiten"
      >
        <IoCloseOutline className="text-lg" aria-hidden />
      </button>
    </div>
  );
}
