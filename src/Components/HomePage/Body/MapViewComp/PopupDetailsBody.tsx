import type { PathPointType } from "hooks/zustand/ui";
import { buildPathPointDetailRows } from "./buildPathPointDetailRows";
import {
  pathPointDetailLabelClass,
  pathPointDetailRowClass,
  pathPointDetailStackedRowClass,
  pathPointDetailValueClass,
} from "./pathPointDetailsChrome";

function DetailRow(input: { label: string; value: string; stacked: boolean }) {
  return (
    <p className={input.stacked ? pathPointDetailStackedRowClass : pathPointDetailRowClass}>
      <span className={pathPointDetailLabelClass}>{input.label}</span>
      <span className={pathPointDetailValueClass}>{input.value}</span>
    </p>
  );
}

export function PopupDetailsBody(input: { point: PathPointType; stacked: boolean }) {
  return (
    <div className="mt-2">
      {buildPathPointDetailRows(input.point).map((row) => (
        <DetailRow
          key={row.label}
          label={row.label}
          value={row.value}
          stacked={input.stacked}
        />
      ))}
    </div>
  );
}
