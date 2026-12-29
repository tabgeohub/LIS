import { ReactNode } from "react";
import { FaStar } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { TfiMoreAlt } from "react-icons/tfi";
import { EnrichedPointType } from "Types";
import { PointsRowActionLinks } from "../SearchedResultsTab/Points/PointsRowActionLinks";
import { resultTabIconButtonClass, resultTabRowClass } from "./resultTabChrome";

export type ResultTabPointRowProps = {
  point: EnrichedPointType;
  isStarred: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onRowClick: () => void;
  onToggleStar: (e: React.MouseEvent) => void;
  onOpenDetails: () => void;
  onOpenMoreMenu: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onEdit: () => void;
  onDelete: () => void;
  onViewPlans: () => void;
  onAddToPlan: () => void;
  footer?: ReactNode;
  layout?: "inline" | "stacked";
};

export default function ResultTabPointRow({
  point,
  isStarred,
  onMouseEnter,
  onMouseLeave,
  onRowClick,
  onToggleStar,
  onOpenDetails,
  onOpenMoreMenu,
  onEdit,
  onDelete,
  onViewPlans,
  onAddToPlan,
  footer,
}: ResultTabPointRowProps) {
  return (
    <div
      className={resultTabRowClass}
      data-selected={isStarred ? "true" : undefined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onRowClick}
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-shell-text">
          <button
            type="button"
            aria-label={isStarred ? "Selectie opheffen" : "Selecteren"}
            aria-pressed={isStarred}
            onClick={(event) => {
              event.stopPropagation();
              onToggleStar(event);
            }}
            className={resultTabIconButtonClass}
          >
            <FaStar
              aria-hidden
              className={`size-5 ${isStarred ? "text-primary" : "text-shell-caption"}`}
            />
          </button>
          <span className="break-words">{point.omschrijving}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-shell-label">
          <button
            type="button"
            aria-label="Details bekijken"
            onClick={(event) => {
              event.stopPropagation();
              onOpenDetails();
            }}
            className={resultTabIconButtonClass}
          >
            <IoIosArrowForward aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Meer acties"
            onClick={(event) => {
              event.stopPropagation();
              onOpenMoreMenu(event);
            }}
            className={resultTabIconButtonClass}
          >
            <TfiMoreAlt aria-hidden />
          </button>
        </div>
      </div>
      <div onClick={(event) => event.stopPropagation()}>
        <PointsRowActionLinks
          onEdit={onEdit}
          onDelete={onDelete}
          onViewPlans={onViewPlans}
          onAddToPlan={onAddToPlan}
        />
        {footer}
      </div>
    </div>
  );
}
