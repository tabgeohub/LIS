import { panelSectionTitleClass } from "../leftPanelStyles";

export const resultTabShellClass = "flex h-full min-h-0 flex-col";

export const resultTabHeadingClass = `${panelSectionTitleClass} tabular-nums`;

export const resultTabListFrameClass =
  "relative flex min-h-0 flex-1 flex-col overflow-hidden border border-shell-border bg-white";

export const resultTabListClass =
  "flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto";

export const resultTabRowClass =
  "flight-plan-card flex-col gap-2 p-3 text-sm text-shell-text";

export const resultTabIconButtonClass =
  "grid size-9 shrink-0 place-items-center rounded-control text-shell-label hover:bg-shell-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export const resultTabEmptyClass =
  "p-4 text-center text-sm text-shell-label";

export const resultTabPopupClass =
  "fixed z-50 max-h-[min(55vh,400px)] w-[min(360px,calc(100vw-16px))] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation thin-scrollbar";

export const resultTabDetailsMenuClass =
  "absolute right-0 top-full z-50 max-h-[min(55vh,400px)] w-[min(360px,calc(100%-8px))] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation thin-scrollbar";
