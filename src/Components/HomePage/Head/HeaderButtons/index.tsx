import { useEffect, useState } from "react";
import { useTabState } from "hooks/zustand/ui";
import { AnimatePresence, motion } from "framer-motion";
import HeadButtonsVoorbereiding from "../HeadButtonsVoorbereiding";
import HeadButtonsTools from "../HeadButtonsTools";
import HeadButtonsNabewerking from "../HeadButtonsNabewerking";
import HeadButtonsTimeslider from "../HeadButtonsTimeslider";
import {
  compactRibbonClass,
  compactRibbonScrollClass,
  ribbonTrayClass,
} from "../Common/ribbonStyles";
import { lisEase } from "@helpers/motion/lisMotion";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return reduced;
}

export default function HeaderButtons() {
  const { selectedPage } = useTabState();
  const reducedMotion = usePrefersReducedMotion();
  const panelId = "lis-ribbon";
  const panelClass =
    selectedPage === "timeslider"
      ? "min-w-0 flex-1"
      : selectedPage === "voorbereiding"
        ? compactRibbonClass
        : compactRibbonScrollClass;

  const fade = reducedMotion
    ? { initial: false as const, animate: { opacity: 1 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.14, ease: lisEase },
      };

  return (
    <div className={ribbonTrayClass}>
      <div
        id={panelId}
        data-ribbon-page={selectedPage}
        role="tabpanel"
        aria-labelledby={`lis-page-tab-${selectedPage}`}
        className={panelClass}
      >
        <AnimatePresence mode="wait">
          {(selectedPage === "creatie" || selectedPage === "voorbereiding") && (
            <motion.div key={selectedPage} {...fade}>
              <HeadButtonsVoorbereiding page={selectedPage} />
            </motion.div>
          )}

          {selectedPage === "tools" && (
            <motion.div key="tools" {...fade}>
              <HeadButtonsTools />
            </motion.div>
          )}

          {selectedPage === "nabewerking" && (
            <motion.div key="nabewerking" {...fade}>
              <HeadButtonsNabewerking />
            </motion.div>
          )}

          {selectedPage === "timeslider" && (
            <motion.div key="timeslider" {...fade}>
              <HeadButtonsTimeslider />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
