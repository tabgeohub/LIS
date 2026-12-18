import { motion, AnimatePresence } from "framer-motion";
import { useHoveredGraphicState } from "hooks/zustand/ui";
import { mapHoverChipClass } from "./mapChromeStyles";
import { lisFadeRight } from "@helpers/motion/lisMotion";

export default function HoveredPointPopup() {
  const { hovered } = useHoveredGraphicState();

  return (
    <AnimatePresence>
      {hovered && (
        <motion.div
          {...lisFadeRight}
          className={`absolute right-14 top-3 z-[10001] ${mapHoverChipClass}`}
        >
          <p className="text-xs text-text-muted">
            {hovered.point?.type === "geometry"
              ? hovered.point?.geometryType === "polygon"
                ? "Veelhoek"
                : "Lijn"
              : "Aandachtspunt"}
          </p>
          <p className="max-w-[240px] truncate text-sm font-semibold text-text">
            {hovered.label}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
