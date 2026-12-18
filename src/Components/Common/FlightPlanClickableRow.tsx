import type { ReactNode } from "react";

type FlightPlanClickableRowProps = {
  selected: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  children: ReactNode;
  action?: ReactNode;
  compact?: boolean;
};

export default function FlightPlanClickableRow({
  selected,
  onClick,
  onMouseEnter,
  onMouseLeave,
  children,
  action,
  compact = false,
}: FlightPlanClickableRowProps) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      data-selected={selected}
      className="flight-plan-card"
    >
      <button
        type="button"
        aria-pressed={selected}
        onClick={onClick}
        className={`group flex min-w-0 flex-1 rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-primary-dark ${
          compact ? "px-2.5 py-2" : "p-3"
        }`}
      >
        {children}
      </button>
      {action}
    </div>
  );
}
