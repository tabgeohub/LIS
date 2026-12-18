import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";
import { EnrichedPointType } from "Types";
import DropDown from "./DropDown";
import { useMapViewState } from "hooks/zustand/ui";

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
    if (!graphicsLayer || !graphicsLayerHover || !yellowGraphicsLayer) return;
    yellowGraphicsLayer.removeAll();
    graphicsLayer.removeAll();
    graphicsLayerHover.removeAll();
    setFase("all");
  };

  const [openListPointDiv, setOpenListPointDiv] = useState(false);
  const { graphicsLayerHover, graphicsLayer, yellowGraphicsLayer } =
    useMapViewState();

  return (
    <div className="relative flex justify-center border-b border-border py-2 text-sm text-text-muted">
      <div>Aandachtspunten: ({pointsData.length})</div>
      <div className="absolute right-2 top-1 gap-x-2">
        <button
          type="button"
          className="mr-2 bg-transparent text-lg font-bold text-text-muted"
        >
          <BsTextParagraph
            className="mt-2"
            onClick={() => setOpenListPointDiv(!openListPointDiv)}
          />
        </button>
      </div>
      <div className="absolute left-2 top-1 gap-x-2">
        <button
          type="button"
          className="bg-transparent text-lg font-bold text-text-muted"
        >
          <IoIosArrowBack className="mt-2" onClick={back} />
        </button>
      </div>
      {openListPointDiv && (
        <DropDown
          starredPoints={starredPoints}
          setStarredPoints={setStarredPoints}
          setOpenListPointDiv={setOpenListPointDiv}
          pointsData={pointsData}
          setFase={setFase}
        />
      )}
    </div>
  );
}
