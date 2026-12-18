import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ResizeHandleSide } from "Components/HomePage/hooks/layout/useResizableSidebar";
import { useEffect, useRef, useState } from "react";
import { useWorkspacePanels } from "./WorkspacePanelContext";
import { workspaceMapReserve } from "./workspacePanelLayout";
import {
  LIS_MOTION_DURATION,
  LIS_MOTION_DURATION_FAST,
  lisEase,
} from "@helpers/motion/lisMotion";

const RESIZE_HANDLE_TITLE = "Versleep om de breedte van het paneel aan te passen";

export default function ResizableSidebarPanel({
  visible,
  bodyStyle,
  wrapperClassName,
  panelClassName,
  handleSide,
  footer,
  children,
}: {
  visible: boolean;
  bodyStyle: React.CSSProperties;
  wrapperClassName?: string;
  panelClassName?: string;
  handleSide: ResizeHandleSide;
  initialWidthRatio: number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const side = handleSide === "right" ? "left" : "right";
  const { widths, setWidth, workspaceWidth } = useWorkspacePanels();
  const sidebarWidthPx = widths[side];
  const otherWidth = widths[side === "left" ? "right" : "left"];
  const maximum = Math.max(0, workspaceWidth - workspaceMapReserve(workspaceWidth) - otherWidth);
  const minimum = Math.min(180, maximum);
  const reduceMotion = useReducedMotion();
  const drag = useRef<{ id: number; x: number; width: number; userSelect: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [settled, setSettled] = useState(false);
  const finish = () => {
    if (!drag.current) return;
    document.body.style.userSelect = drag.current.userSelect;
    drag.current = null;
    setDragging(false);
  };
  useEffect(() => {
    if (!visible) {
      finish();
      setSettled(false);
    }
    return finish;
  }, [visible]);

  const handlePositionClass =
    handleSide === "right" ? "right-0" : "left-0";
  const widthDuration = settled || reduceMotion || dragging ? 0 : LIS_MOTION_DURATION;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          style={bodyStyle}
          className={`${wrapperClassName ?? ""} shrink-0 min-w-0 overflow-hidden`}
          initial={{ width: 0, opacity: 0 }}
          animate={{
            width: sidebarWidthPx,
            opacity: 1,
            transition: { duration: widthDuration, ease: lisEase },
          }}
          exit={{
            width: 0,
            opacity: 0,
            transition: {
              duration: reduceMotion ? 0 : LIS_MOTION_DURATION_FAST,
              ease: lisEase,
            },
          }}
          onAnimationComplete={(definition) => {
            if (
              typeof definition === "object" &&
              definition !== null &&
              "width" in definition &&
              definition.width === 0
            ) {
              return;
            }
            setSettled(true);
          }}
        >
          <div className={panelClassName} style={{ width: sidebarWidthPx }}>
            {children}

            <div
              role="separator"
              aria-orientation="vertical"
              aria-label={RESIZE_HANDLE_TITLE}
              aria-valuemin={Math.round(minimum)}
              aria-valuemax={Math.round(maximum)}
              aria-valuenow={Math.round(sidebarWidthPx)}
              tabIndex={0}
              onKeyDown={(event) => {
                const step = event.shiftKey ? 50 : 10;
                const delta = event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0;
                if (event.key === "Home") setWidth(side, minimum);
                else if (event.key === "End") setWidth(side, maximum);
                else if (delta) setWidth(side, sidebarWidthPx + (side === "left" ? delta : -delta));
                else return;
                event.preventDefault();
              }}
              onPointerDown={(event) => {
                if (event.button !== 0 || !event.isPrimary) return;
                event.preventDefault();
                drag.current = { id: event.pointerId, x: event.clientX, width: sidebarWidthPx, userSelect: document.body.style.userSelect };
                document.body.style.userSelect = "none";
                setDragging(true);
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!drag.current || drag.current.id !== event.pointerId) return;
                const delta = event.clientX - drag.current.x;
                setWidth(side, drag.current.width + (side === "left" ? delta : -delta));
              }}
              onPointerUp={finish}
              onPointerCancel={finish}
              onLostPointerCapture={finish}
              className={`absolute top-0 ${handlePositionClass} z-10 h-full w-2 touch-none cursor-ew-resize bg-transparent transition-colors duration-theme hover:bg-primary/35 active:bg-primary/50 focus-visible:bg-primary/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}
              title={RESIZE_HANDLE_TITLE}
            />
          </div>

          {footer}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
