import { MutableRefObject, RefObject } from "react";
import { horizontalScrollButtonClass } from "../../../bottomPanelClasses";
import { scrollHorizontally } from "../functions/scrollHorizontally";
import { syncScrollPositions } from "../functions/syncScrollPositions";

interface HorizontalScrollControlsProps {
  needsHorizontalScroll: boolean;
  tableScrollWidth: number;
  topScrollRef: RefObject<HTMLDivElement>;
  tableScrollRef: RefObject<HTMLDivElement>;
  syncingRef: MutableRefObject<boolean>;
  onTopScroll?: () => void;
}

export default function HorizontalScrollControls({
  needsHorizontalScroll,
  tableScrollWidth,
  topScrollRef,
  tableScrollRef,
  syncingRef,
  onTopScroll,
}: HorizontalScrollControlsProps) {
  if (!needsHorizontalScroll) return null;

  const handleTopScroll = () => {
    syncScrollPositions({
      source: "top",
      topScrollRef,
      tableScrollRef,
      syncingRef,
    });
    if (onTopScroll) onTopScroll();
  };

  return (
    <div className="flex items-center gap-2 mb-1 min-w-0 max-w-full shrink-0">
      <button
        type="button"
        aria-label="Naar links"
        onClick={() =>
          scrollHorizontally({ direction: "left", tableScrollRef, topScrollRef })
        }
        className={horizontalScrollButtonClass}
      >
        ←
      </button>
      <div
        ref={topScrollRef}
        onScroll={handleTopScroll}
        className="h-4 flex-1 overflow-x-auto thin-scrollbar"
      >
        <div
          style={{
            width: `${tableScrollWidth}px`,
            height: "4px",
          }}
        />
      </div>
      <button
        type="button"
        aria-label="Naar rechts"
        onClick={() =>
          scrollHorizontally({ direction: "right", tableScrollRef, topScrollRef })
        }
        className={horizontalScrollButtonClass}
      >
        →
      </button>
    </div>
  );
}

