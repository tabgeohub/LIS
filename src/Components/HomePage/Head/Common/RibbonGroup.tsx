import { useId } from "react";
import {
  ribbonGroupClass,
  ribbonGroupLabelClass,
  ribbonGroupTrailClass,
  ribbonToolsRowClass,
} from "./ribbonStyles";
import { classNames } from "helpers/dom/classNames";

/** Labeled tool group. Trailing groups sit at the end of the ribbon when space allows. */
export default function RibbonGroup({
  label,
  children,
  className,
  trail = false,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  trail?: boolean;
}) {
  const labelId = useId();

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className={classNames(
        ribbonGroupClass,
        trail && ribbonGroupTrailClass,
        className
      )}
    >
      <div className={ribbonToolsRowClass}>{children}</div>
      <p id={labelId} className={ribbonGroupLabelClass}>
        {label}
      </p>
    </div>
  );
}
