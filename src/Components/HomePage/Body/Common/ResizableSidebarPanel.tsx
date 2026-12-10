import { AnimatePresence, motion } from "framer-motion";
import {
  ResizeHandleSide,
  useResizableSidebar,
} from "Components/HomePage/hooks/layout/useResizableSidebar";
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
  initialWidthRatio,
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
  const { sidebarWidthPx, onResizeMouseDown } = useResizableSidebar(
    initialWidthRatio,
    handleSide
  );

  const handlePositionClass =
    handleSide === "right" ? "right-0" : "left-0";

  return (
    <AnimatePresence>
      {visible && (
        <div style={bodyStyle} className={wrapperClassName}>
          <motion.div
            className={panelClassName}
            initial={{ width: 0, opacity: 0 }}
            animate={{
              width: sidebarWidthPx,
              opacity: 1,
              transition: { duration: LIS_MOTION_DURATION, ease: lisEase },
            }}
            exit={{
              width: 0,
              opacity: 0,
              transition: { duration: LIS_MOTION_DURATION_FAST, ease: lisEase },
            }}
          >
            {children}

            <div
              role="separator"
              aria-orientation="vertical"
              aria-label={RESIZE_HANDLE_TITLE}
              onMouseDown={(e) => onResizeMouseDown(e.clientX)}
              className={`absolute top-0 ${handlePositionClass} z-10 h-full w-1.5 cursor-ew-resize bg-transparent transition-colors duration-theme hover:bg-primary/35 active:bg-primary/50`}
              title={RESIZE_HANDLE_TITLE}
            />
          </motion.div>

          {footer}
        </div>
      )}
    </AnimatePresence>
  );
}
