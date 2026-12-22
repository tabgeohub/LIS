import { classNames } from "helpers/dom/classNames";

/** Left/right drawer chrome — iOS panel/rail surfaces, desktop sidebar density. */

export const leftPanelShellClass =
  "relative flex min-h-0 flex-1 flex-col overflow-hidden border-r border-border bg-white";

export const leftPanelFooterClass =
  "flex h-12 w-full shrink-0 items-stretch overflow-x-auto border-t border-border bg-surface-sunken";

export const rightPanelShellClass =
  "relative flex min-h-0 flex-1 flex-col overflow-hidden border-l border-border bg-white shadow-sm";

export const panelSectionHeaderClass =
  "relative z-20 flex min-h-[36px] items-center justify-center border-b border-shell-border bg-shell-ribbon px-10 py-1";

/** Default padding for scrollable panel body content under the header rail. */
export const panelBodyClass = "space-y-lis-section p-lis-section";

export const panelSectionTitleClass =
  "min-w-0 break-words text-center text-lg font-semibold leading-6 text-shell-text";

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
