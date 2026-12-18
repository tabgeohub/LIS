import type { IconType } from "react-icons";
import { FiChevronRight } from "react-icons/fi";

type FlightPlanChoiceProps = {
  icon: IconType;
  iconClassName: string;
  title: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
};

export default function FlightPlanChoice({
  icon: Icon,
  iconClassName,
  title,
  description,
  onClick,
  disabled,
}: FlightPlanChoiceProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group flex w-full items-center gap-3 rounded-lg border border-border bg-white p-3 text-left transition-colors enabled:hover:border-primary/40 enabled:hover:bg-blue-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait"
    >
      <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${iconClassName}`}>
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 flex-1 break-words">
        <span className="block text-sm font-semibold leading-5 text-text">{title}</span>
        <span className="mt-0.5 block text-xs leading-[18px] text-slate-600">{description}</span>
      </span>
      <FiChevronRight aria-hidden className="size-4 shrink-0 text-slate-400 group-hover:text-primary" />
    </button>
  );
}
