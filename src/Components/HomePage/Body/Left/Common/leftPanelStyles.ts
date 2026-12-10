import { classNames } from "helpers/dom/classNames";

/** Left/right drawer chrome — iOS panel/rail surfaces, desktop sidebar density. */

export const leftPanelShellClass =
  "relative !h-[91%] overflow-hidden border-r border-border bg-white";

export const leftPanelFooterClass =
  "absolute bottom-0 left-0 flex w-full !h-[8%] items-stretch border-t border-border bg-surface-sunken";

export const rightPanelShellClass =
  "relative !h-full overflow-hidden border-l border-border bg-white shadow-sm";

export const panelSectionHeaderClass =
  "relative flex min-h-[48px] items-center justify-center border-b border-shell-border bg-shell-ribbon px-10 py-2";

/** Default padding for scrollable panel body content under the header rail. */
export const panelBodyClass = "space-y-lis-section p-lis-section";

export const panelSectionTitleClass =
  "truncate text-lg font-semibold leading-6 text-shell-text";

export const panelSectionDividerClass =
  "mt-2 h-px w-full bg-border";

export const panelCloseButtonClass =
  "absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-control text-lg font-semibold leading-none text-text-muted transition-colors duration-theme hover:bg-primary-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

/** Bottom utility tabs — selected uses soft primary fill on sunken rail. */
export function bottomTabButtonClass(active: boolean): string {
  return classNames(
    "flex h-full items-center gap-x-2 px-lis-outer transition-colors duration-theme",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40",
    active
      ? "border-t-2 border-primary bg-primary-muted font-semibold text-primary shadow-sm"
      : "border-t-2 border-transparent text-text-muted hover:bg-primary-muted hover:text-primary"
  );
}

export const bottomTabIconClass = "size-5 shrink-0 text-primary";

export const bottomTabLabelClass = "text-xs font-semibold whitespace-nowrap";
