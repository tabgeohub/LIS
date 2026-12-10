import { useEffect, useRef, useState } from "react";
import { useTabState } from "hooks/zustand/ui";
import { AnimatePresence, motion } from "framer-motion";
import HeadButtonsVoorbereiding from "../HeadButtonsVoorbereiding";
import HeadButtonsTools from "../HeadButtonsTools";
import HeadButtonsNabewerking from "../HeadButtonsNabewerking";
import HeadButtonsTimeslider from "../HeadButtonsTimeslider";
import { ribbonScrollClass, ribbonTrayClass } from "../Common/ribbonStyles";
import { lisEase } from "@helpers/motion/lisMotion";
import LisIcon from "../Common/LisIcon";
import { LIS_MAP_CONTROL_ICONS } from "../Common/lisIconRegistry";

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
  const [collapsed, setCollapsed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const collapseRef = useRef<HTMLButtonElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<"expand" | "collapse" | null>(null);
  const panelId = "lis-ribbon";

  useEffect(() => {
    if (pendingFocus.current === "expand") expandRef.current?.focus();
    if (pendingFocus.current === "collapse") collapseRef.current?.focus();
    pendingFocus.current = null;
  }, [collapsed]);

  const fade = reducedMotion
    ? { initial: false as const, animate: { opacity: 1 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.14, ease: lisEase },
      };

  function collapseRibbon() {
    pendingFocus.current = "expand";
    setCollapsed(true);
  }

  function expandRibbon() {
    pendingFocus.current = "collapse";
    setCollapsed(false);
  }

  return (
    <div className={ribbonTrayClass}>
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`lis-page-tab-${selectedPage}`}
        hidden={collapsed}
        className={ribbonScrollClass}
      >
        <AnimatePresence mode="wait">
          {selectedPage === "voorbereiding" && (
            <motion.div key="voorbereiding" {...fade}>
              <HeadButtonsVoorbereiding />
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

      {collapsed ? (
        <button
          ref={expandRef}
          type="button"
          className="lis-chrome-icon-btn m-1"
          aria-expanded={false}
          aria-controls={panelId}
          title="Lint uitklappen"
          onClick={expandRibbon}
        >
          <LisIcon
            relativePath={LIS_MAP_CONTROL_ICONS.ribbonCollapse}
            className="h-[18px] w-[18px]"
          />
          <span className="sr-only">Lint uitklappen</span>
        </button>
      ) : (
        <button
          ref={collapseRef}
          type="button"
          className="lis-chrome-icon-btn m-1 self-center"
          aria-expanded={true}
          aria-controls={panelId}
          title="Lint inklappen"
          onClick={collapseRibbon}
        >
          <LisIcon
            relativePath={LIS_MAP_CONTROL_ICONS.ribbonCollapse}
            className="h-[18px] w-[18px]"
          />
          <span className="sr-only">Lint inklappen</span>
        </button>
      )}
    </div>
  );
}
