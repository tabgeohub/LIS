import { RefObject } from "react";
import { EnrichedPointType } from "Types";
import ClickedPointFunctions from "Components/HomePage/Body/Bottom/ClickedPointFunctions";
import { resultTabPopupClass } from "./resultTabChrome";

export default function ResultTabClickedPointPopup({
  clickedPoint,
  position,
  popupRef,
  onRemoveFromResults,
}: {
  clickedPoint: EnrichedPointType;
  position: { top: number; left: number };
  popupRef: RefObject<HTMLDivElement>;
  onRemoveFromResults?: (point: EnrichedPointType) => void;
}) {
  return (
    <div
      ref={popupRef}
      className={resultTabPopupClass}
      style={{
        top: Math.min(position.top + 4, window.innerHeight - 16),
        left: Math.max(
          8,
          Math.min(
            position.left,
            window.innerWidth - Math.min(360, window.innerWidth - 16) - 8
          )
        ),
      }}
    >
      <ClickedPointFunctions
        clickedPoint={clickedPoint}
        chrome="search"
        onRemoveFromResults={onRemoveFromResults}
      />
    </div>
  );
}
