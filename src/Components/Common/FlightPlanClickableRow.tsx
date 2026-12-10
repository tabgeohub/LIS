import { ReactNode } from "react";
import { classNames } from "helpers/dom/classNames";

type FlightPlanClickableRowProps = {
  selected: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  children: ReactNode;
  className?: string;
};

/** Shared clickable row shell for flight-plan list items (iOS selected-card language). */
export default function FlightPlanClickableRow({
  selected,
  onClick,
  onMouseEnter,
  onMouseLeave,
  children,
  className = "",
}: FlightPlanClickableRowProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={classNames(
        "cursor-pointer border-l-2 p-lis-row transition-colors duration-theme",
        selected
          ? "border-primary bg-primary-muted"
          : "border-transparent hover:bg-primary-muted/60",
        className
      )}
    >
      {children}
    </div>
  );
}
