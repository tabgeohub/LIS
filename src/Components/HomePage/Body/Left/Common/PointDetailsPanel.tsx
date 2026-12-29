import ClickedPointFunctions from "Components/HomePage/Body/Bottom/ClickedPointFunctions";
import PointDetailsFieldsList from "Components/HomePage/Body/Left/Common/PointDetailsFieldsList";
import { useState } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { EnrichedPointType } from "Types";
import { panelSectionTitleClass } from "./leftPanelStyles";
import { resultTabDetailsMenuClass, resultTabIconButtonClass } from "./ResultTab/resultTabChrome";

export type PointDetailsPanelProps = {
  clickedPoint: EnrichedPointType | undefined;
  onBack: () => void;
  onDetailsToggle?: () => void;
  onRemoveFromResults?: (point: EnrichedPointType) => void;
};

/** Shared point-details chrome used by ResultTab and SearchedResultsTab. */
export default function PointDetailsPanel({
  clickedPoint,
  onBack,
  onDetailsToggle,
  onRemoveFromResults,
}: PointDetailsPanelProps) {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative flex min-h-12 items-center justify-center border-b border-shell-border bg-white px-12 py-2">
        <button type="button" aria-label="Vorige" onClick={onBack} className={`absolute left-2 ${resultTabIconButtonClass}`}>
          <IoIosArrowBack className="size-5" aria-hidden />
        </button>

        <h4 className={panelSectionTitleClass}>{clickedPoint?.omschrijving}</h4>

        <button
          type="button" aria-label="Aandachtspunt acties" aria-expanded={showPopup}
          className={`absolute right-2 ${resultTabIconButtonClass}`}
          onClick={() => {
            setShowPopup(!showPopup);
            onDetailsToggle?.();
          }}
        >
          <BsTextParagraph className="size-5" aria-hidden />
        </button>

        {showPopup && (
          <div className={resultTabDetailsMenuClass}>
            <ClickedPointFunctions
              clickedPoint={clickedPoint}
              chrome="search"
              onRemoveFromResults={onRemoveFromResults}
            />
          </div>
        )}
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <div className="space-y-3 rounded-card border border-shell-border bg-white p-3">
        <p className="text-sm font-semibold text-shell-text">Details</p>
        <PointDetailsFieldsList point={clickedPoint} />
        </div>
      </div>
    </div>
  );
}
