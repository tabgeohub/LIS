/** Padpuntdetails overlay: 300 px panel, 16 px rows, 36 px close, compact hover chip. */

export const pathPointDetailsPanelClass =
  "absolute right-14 top-3 z-50 flex w-[300px] max-w-[calc(100%-4.5rem)] max-h-[calc(100%-1rem)] flex-col overflow-hidden rounded-panel border border-shell-border bg-white shadow-jubilation";

export const pathPointDetailsHeaderClass =
  "flex shrink-0 flex-nowrap items-center justify-between gap-2 border-b border-shell-border bg-white px-3 py-2";

export const pathPointDetailsTitleClass =
  "min-w-0 truncate whitespace-nowrap text-sm font-semibold leading-[22px] text-shell-text";

export const pathPointDetailsCloseClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-shell-label transition-colors duration-theme hover:bg-shell-control-hover hover:text-shell-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const pathPointDetailsBodyClass =
  "thin-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-3";

export const pathPointDetailRowClass =
  "grid grid-cols-2 gap-x-2 border-b border-shell-border py-1.5 last:border-b-0";

export const pathPointDetailStackedRowClass =
  "grid grid-cols-1 gap-y-0.5 border-b border-shell-border py-1.5 last:border-b-0";

export const pathPointDetailLabelClass =
  "text-sm font-medium leading-[22px] text-shell-label";

export const pathPointDetailValueClass =
  "break-words text-sm font-semibold leading-[22px] tabular-nums text-shell-text";

export const pathPointHoverChipClass =
  "rounded-control border border-shell-border bg-white px-3 py-2 shadow-sm";

export const pathPointHoverKindClass =
  "text-sm leading-[22px] text-shell-label";

export const pathPointHoverLabelClass =
  "max-w-[240px] truncate text-sm font-semibold leading-[22px] text-shell-text";
