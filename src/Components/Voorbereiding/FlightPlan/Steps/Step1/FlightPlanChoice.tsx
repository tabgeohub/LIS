import type { IconType } from "react-icons";
import { FiChevronRight } from "react-icons/fi";
import {
  flightPlanCreateChoiceClass,
  flightPlanCreateChoiceDescriptionClass,
} from "../../flightPlanCreateChrome";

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
      className={flightPlanCreateChoiceClass}
    >
      <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${iconClassName}`}>
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 flex-1 break-words">
        <span className="block text-sm font-semibold leading-5 text-text">{title}</span>
        <span className={flightPlanCreateChoiceDescriptionClass}>{description}</span>
      </span>
      <FiChevronRight aria-hidden className="size-4 shrink-0 text-slate-400 group-hover:text-primary" />
    </button>
  );
}
