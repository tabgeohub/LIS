import { useEffect, useRef } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import ListPointFunctions from "./ListPointsFunctions";
import { EnrichedPointType } from "Types";
import { resultTabHeadingClass, resultTabIconButtonClass } from "./resultTabChrome";

type ResultTabPointsHeaderProps = {
  count: number;
  onBack: () => void;
  openListPointDiv: boolean;
  setOpenListPointDiv: (open: boolean) => void;
  setFase: (value: string) => void;
  starredPoints: EnrichedPointType[];
  setStarredPoints: (points: EnrichedPointType[]) => void;
};

export default function ResultTabPointsHeader({
  count,
  onBack,
  openListPointDiv,
  setOpenListPointDiv,
  setFase,
  starredPoints,
  setStarredPoints,
}: ResultTabPointsHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!openListPointDiv) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenListPointDiv(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenListPointDiv(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openListPointDiv, setOpenListPointDiv]);

  return (
    <div ref={headerRef} className="relative flex min-h-12 items-center justify-center border-b border-shell-border bg-white px-12 py-2">
      <button
        type="button"
        aria-label="Vorige"
        className={`absolute left-2 ${resultTabIconButtonClass}`}
        onClick={onBack}
      >
        <IoIosArrowBack className="size-5" aria-hidden />
      </button>

      <h4 className={resultTabHeadingClass}>Resultaten ({count})</h4>

      <button
        type="button"
        aria-label="Resultaten acties"
        aria-expanded={openListPointDiv}
        ref={triggerRef}
        className={`absolute right-2 ${resultTabIconButtonClass}`}
        onClick={() => setOpenListPointDiv(!openListPointDiv)}
      >
        <BsTextParagraph className="size-5" aria-hidden />
      </button>

      {openListPointDiv && (
        <ListPointFunctions
          setStarredPoints={setStarredPoints}
          starredPoints={starredPoints}
          setOpenListPointDiv={setOpenListPointDiv}
          setFase={setFase}
        />
      )}
    </div>
  );
}
