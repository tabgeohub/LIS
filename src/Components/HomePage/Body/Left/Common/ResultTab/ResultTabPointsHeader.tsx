import { useEffect, useRef } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import ListPointFunctions from "./ListPointsFunctions";
import { EnrichedPointType } from "Types";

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
    <div ref={headerRef} className="relative flex min-h-12 items-center justify-center border-b border-border bg-white px-12 py-2">
      <button
        type="button"
        aria-label="Vorige"
        className="absolute left-2 grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        onClick={onBack}
      >
        <IoIosArrowBack className="size-5" aria-hidden />
      </button>

      <h4 className="text-sm font-semibold text-shell-text">Resultaten ({count})</h4>

      <button
        type="button"
        aria-label="Resultaten acties"
        aria-expanded={openListPointDiv}
        ref={triggerRef}
        className="absolute right-2 grid size-9 place-items-center rounded-control text-shell-label hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        onClick={() => setOpenListPointDiv(!openListPointDiv)}
      >
        <BsTextParagraph className="size-5" aria-hidden />
      </button>

      {openListPointDiv && (
        <div className="absolute right-2 top-full z-50 max-h-[min(60vh,400px)] w-[min(350px,calc(100vw-16px))] overflow-y-auto rounded-lg border border-shell-border bg-white shadow-lg thin-scrollbar">
          <ListPointFunctions
            setStarredPoints={setStarredPoints}
            starredPoints={starredPoints}
            setOpenListPointDiv={setOpenListPointDiv}
            setFase={setFase}
          />
        </div>
      )}
    </div>
  );
}
