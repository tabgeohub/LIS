import { motion, AnimatePresence } from "framer-motion";
import { useHoveredGraphicState } from "hooks/zustand/ui";
import { lisFadeRight } from "@helpers/motion/lisMotion";
import {
  pathPointHoverChipClass,
  pathPointHoverKindClass,
  pathPointHoverLabelClass,
} from "./pathPointDetailsChrome";

export default function HoveredPointPopup() {
  const { hovered } = useHoveredGraphicState();

  return (
    <AnimatePresence>
      {hovered && (
        <motion.div
          {...lisFadeRight}
          className={`absolute right-14 top-3 z-[10001] ${pathPointHoverChipClass}`}
        >
          <p className={pathPointHoverKindClass}>
            {hovered.point?.type === "geometry"
              ? hovered.point?.geometryType === "polygon"
                ? "Veelhoek"
                : "Lijn"
              : "Aandachtspunt"}
          </p>
          <p className={pathPointHoverLabelClass}>{hovered.label}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
