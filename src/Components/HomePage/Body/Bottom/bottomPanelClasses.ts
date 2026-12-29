import { pointDetailFieldLabel } from "../Left/Common/pointDetailFieldLabels";

export const tableActionMenuClass =
  "absolute bottom-full right-4 z-10 w-full max-w-80 max-h-[180px] overflow-y-auto rounded-card border border-border bg-white p-1.5 shadow-jubilation";

export const pointsTabListClass =
  "flex min-w-0 max-w-full shrink-0 gap-1 overflow-x-auto border-b border-border bg-surface-sunken px-3 pb-0 pt-2";

export const pointsTabCountClass =
  "inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-sm leading-[22px] tabular-nums";

export const horizontalScrollButtonClass = "quiet-button shrink-0 px-2";

export const tableHeaderClass =
  "sticky top-0 z-10 bg-white text-sm text-shell-label";

export const tableHeaderButtonClass =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-control text-text-muted hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export const rowIconButtonClass =
  "grid size-9 shrink-0 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export function starButtonLabel(isStarred: boolean): string {
  return isStarred ? "Selectie opheffen" : "Selecteren";
}

export const MORE_ACTIONS_LABEL = "Meer acties";

export const GEOMETRY_MORE_TITLE = "Geometrie-acties nog niet beschikbaar";

export const DRAG_COLUMN_LABEL = "Kolom verslepen";

const TABLE_COLUMN_LABELS: Record<string, string> = {
  type: "Type",
  activiteit: "Activiteit",
  organisatie: "Organisatie",
  points_count: "Aantal punten",
};

export function tableColumnLabel(column: string): string {
  return TABLE_COLUMN_LABELS[column] ?? pointDetailFieldLabel(column);
}

export function geometryTypeLabel(type: string): string {
  if (type === "polygon") return "Veelhoek";
  if (type === "line") return "Lijn";
  return type;
}

export const tableCellClass =
  "max-w-xs whitespace-normal break-words px-2 py-4";

export const PLAN_VIEW_TABS = [
  { label: "Details", value: "Details" },
  { label: "Gps_tracks (gerelateerd)", value: "Gps_tracks" },
  { label: "Gps_locaties (gerelateerd)", value: "Gps_locaties" },
  { label: "Waypoints (gerelateerd)", value: "Waypoints" },
  { label: "Tracks (gerelateerd)", value: "Tracks" },
] as const;

export const plansTabListClass =
  "flex min-w-0 gap-1 overflow-x-auto border-b border-border bg-surface-sunken px-3 pt-2";

export function plansTabClass(active: boolean): string {
  const base =
    "shrink-0 rounded-t-control border px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1";
  return active
    ? `${base} border-border border-b-white bg-white font-semibold text-primary`
    : `${base} border-transparent bg-transparent font-medium text-text-muted hover:bg-primary-muted hover:text-primary`;
}

export const detailLabelClass = "text-sm text-shell-label";

export const actionRowButtonClass =
  "flex min-h-11 w-full items-center gap-3 border-b border-border bg-white p-2 text-left hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export const actionRowIconClass =
  "grid size-9 shrink-0 place-items-center rounded-control bg-primary-muted text-primary [&_svg]:size-5";

export const actionRowTitleClass = "text-sm font-semibold text-text";

export const actionRowDescriptionClass = "text-sm text-text-muted";

export const plansActionCardClass =
  "absolute right-0 top-10 z-10 max-h-[calc(100vh-120px)] w-80 overflow-y-auto rounded-card border border-border bg-white p-1.5 shadow-jubilation thin-scrollbar";

export const pointActionCardClass =
  "fixed z-50 w-64 max-w-64 overflow-hidden rounded-card border border-border bg-white p-1.5 shadow-jubilation";
