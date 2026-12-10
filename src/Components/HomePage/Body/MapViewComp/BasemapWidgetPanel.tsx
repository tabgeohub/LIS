import BasemapsList from "../Left/Common/KaartLegend/BasemapsList";
import { AnimatePresence, motion } from "framer-motion";
import type { MutableRefObject } from "react";
import { mapFloatingPanelClass } from "./mapChromeStyles";
import { lisFadeUp } from "@helpers/motion/lisMotion";

export function BasemapWidgetPanel(props: {
  open: boolean;
  panelRef: MutableRefObject<HTMLDivElement | null>;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {props.open && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[999]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            onClick={props.onClose}
          />
          <motion.div
            key="panel"
            ref={props.panelRef}
            className={`absolute bottom-full left-0 z-[1001] mb-2 w-64 pb-2 ${mapFloatingPanelClass}`}
            {...lisFadeUp}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border bg-surface px-3 py-2">
              <p className="text-xs font-semibold text-text">Basemap</p>
            </div>
            <BasemapsList usedPlace="Map" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
