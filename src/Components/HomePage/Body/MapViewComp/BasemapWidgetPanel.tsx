import BasemapsList from "../Left/Common/KaartLegend/BasemapsList";
import { AnimatePresence, motion } from "framer-motion";
import type { MutableRefObject } from "react";
import { mapFloatingPanelClass } from "./mapChromeStyles";
import { lisFadeUp } from "@helpers/motion/lisMotion";

export function BasemapWidgetPanel(props: {
  open: boolean;
  panelRef: MutableRefObject<HTMLDivElement | null>;
  onClose: () => void;
  maxHeight: number;
  maxWidth: number;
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
            data-basemap-panel
            style={{ maxHeight: props.maxHeight, maxWidth: props.maxWidth, overflowY: "auto" }}
            className={`absolute bottom-full left-0 z-[1001] mb-2 w-64 max-w-[calc(100vw-5rem)] pb-2 ${mapFloatingPanelClass}`}
            {...lisFadeUp}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border bg-surface px-3 py-2">
              <p className="text-xs font-semibold text-text">Ondergrond</p>
            </div>
            <BasemapsList usedPlace="Map" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
