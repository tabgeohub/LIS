import { RefObject } from "react";
import { EnrichedPointType } from "Types";
import { pointActionCardClass } from "../../../bottomPanelClasses";
import ClickedPointFunctions from "../../../ClickedPointFunctions";

interface ClickedPointPopupProps {
  clickedPoint: EnrichedPointType | undefined;
  clickedPointPosition: { top: number; left: number } | null;
  popupRef: RefObject<HTMLDivElement>;
  onRemoveFromResults?: (point: EnrichedPointType) => void;
}

export default function ClickedPointPopup({
  clickedPoint,
  clickedPointPosition,
  popupRef,
  onRemoveFromResults,
}: ClickedPointPopupProps) {
  if (!clickedPoint || !clickedPointPosition) return null;

  return (
    <div
      ref={popupRef}
      className={pointActionCardClass}
      style={{
        bottom: window.innerHeight - clickedPointPosition.top + 30,
        left: clickedPointPosition.left + 30,
      }}
    >
      <ClickedPointFunctions
        clickedPoint={clickedPoint}
        onRemoveFromResults={onRemoveFromResults}
      />
    </div>
  );
}

