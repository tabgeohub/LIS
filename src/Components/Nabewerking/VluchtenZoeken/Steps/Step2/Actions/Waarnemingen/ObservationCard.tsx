import type { IconType } from "react-icons";
import { FiCheck, FiImage } from "react-icons/fi";

export function ObservationCard({
  title, type, icon: Icon, tone, selected, attachmentCount, onClick, onMouseEnter, onMouseLeave,
}: {
  title: string;
  type: string;
  icon: IconType;
  tone: string;
  selected: boolean;
  attachmentCount: number;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
      className="flight-plan-card flex w-full items-center gap-3 p-3 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      data-selected={selected}>
      <span className={`grid size-9 shrink-0 place-items-center rounded-md ${tone}`}>
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block break-words font-semibold text-shell-text">{title}</span>
        <span className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span>{type}</span>
        </span>
      </span>
      {(selected || attachmentCount > 0) && (
        <span className="flex shrink-0 flex-col items-end justify-between self-stretch">
          {selected ? <FiCheck aria-hidden className="size-5 text-primary" /> : <span aria-hidden />}
          {attachmentCount > 0 && <span className="inline-flex items-center gap-1 text-sm text-slate-600">
            <FiImage aria-hidden /> {attachmentCount} <span className="sr-only">foto's</span>
          </span>}
        </span>
      )}
    </button>
  );
}
