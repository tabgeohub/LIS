import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { useCallback, useState } from "react";
import { EnrichedPointType } from "Types";
import DropDown from "./DropDown";
import { useMapViewState } from "hooks/zustand/ui";
import { useDismissOnOutsidePress } from "../shared/useDismissOnOutsidePress";

export default function Header({
  pointsData,
  setFase,
  setStarredPoints,
  starredPoints,
}: {
  pointsData: EnrichedPointType[];
  setFase: (value: string) => void;
  setStarredPoints: (value: EnrichedPointType[]) => void;
  starredPoints: EnrichedPointType[];
}) {
  const back = () => {
    yellowGraphicsLayer?.removeAll();
    graphicsLayer?.removeAll();
    graphicsLayerHover?.removeAll();
    setFase("all");
  };

  const [openListPointDiv, setOpenListPointDiv] = useState(false);
  const closeListPointDiv = useCallback(() => setOpenListPointDiv(false), []);
  const menu = useDismissOnOutsidePress(openListPointDiv, closeListPointDiv);
  const { graphicsLayerHover, graphicsLayer, yellowGraphicsLayer } =
    useMapViewState();

  return (
    <div className="relative flex min-h-12 items-center justify-center border-b border-border bg-white px-12 py-2 text-sm font-semibold text-shell-text">
      <div>Aandachtspunten: ({pointsData.length})</div>
      <div className="absolute right-2 top-1 gap-x-2">
        <button
          ref={menu.triggerRef}
          type="button"
          aria-label="Aandachtspunten acties" aria-expanded={openListPointDiv}
          onClick={() => setOpenListPointDiv(!openListPointDiv)}
          className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <BsTextParagraph
            className="size-5" aria-hidden
          />
        </button>
      </div>
      <div className="absolute left-2 top-1 gap-x-2">
        <button
          type="button"
          aria-label="Vorige" onClick={back}
          className="grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <IoIosArrowBack className="size-5" aria-hidden />
        </button>
      </div>
      {openListPointDiv && (
        <div ref={menu.menuRef}>
          <DropDown
            starredPoints={starredPoints}
            setStarredPoints={setStarredPoints}
            setOpenListPointDiv={setOpenListPointDiv}
            pointsData={pointsData}
            setFase={setFase}
          />
        </div>
      )}
    </div>
  );
}
