import { FaStar } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { TfiMoreAlt } from "react-icons/tfi";
import type { EnrichedPointType } from "Types";
import { PointsRowActionLinks } from "./PointsRowActionLinks";

export function PointsListRow(props: {
  point: EnrichedPointType;
  isStarred: boolean;
  onHover: () => void;
  onLeave: () => void;
  onGoTo: () => void;
  onToggleStar: (e: React.MouseEvent) => void;
  onOpenDetails: () => void;
  onOpenMore: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onEdit: () => void;
  onDelete: () => void;
  onViewPlans: () => void;
  onAddToPlan: () => void;
}) {
  return (
    <div
      className="flight-plan-card flex-col gap-2 p-3"
      onMouseEnter={props.onHover}
      onMouseLeave={props.onLeave}
      onClick={props.onGoTo}
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-shell-text">
          <button type="button" aria-label={props.isStarred ? "Selectie opheffen" : "Selecteren"} aria-pressed={props.isStarred} onClick={props.onToggleStar}
            className="grid size-9 shrink-0 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <FaStar aria-hidden
            className={`size-5 ${
              props.isStarred ? "text-primary" : "text-shell-caption"
            }`}
          />
          </button>
          <span className="break-words">{props.point.omschrijving}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-shell-label">
          <button type="button" aria-label="Details bekijken" onClick={props.onOpenDetails} className="grid size-9 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><IoIosArrowForward aria-hidden /></button>
          <button type="button" aria-label="Meer acties" onClick={props.onOpenMore} className="grid size-9 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><TfiMoreAlt aria-hidden /></button>
        </div>
      </div>
      <PointsRowActionLinks
        onEdit={props.onEdit}
        onDelete={props.onDelete}
        onViewPlans={props.onViewPlans}
        onAddToPlan={props.onAddToPlan}
      />
    </div>
  );
}
