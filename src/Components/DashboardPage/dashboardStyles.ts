/** Shared dashboard chrome — same iOS-mapped tokens as Home, utilitarian admin density. */

export const dashboardPageClass =
  "flex min-h-screen w-full flex-col bg-surface-sunken";

export const dashboardPanelClass =
  "rounded-panel border border-border bg-white shadow-sm";

export const dashboardPanelHeaderClass =
  "border-b border-border bg-surface px-6 py-4";

export const dashboardPanelTitleClass =
  "text-xl font-semibold text-text";

export const dashboardPanelBodyClass = "p-6";

export const dashboardNavItemClass = (active: boolean) =>
  [
    "w-full rounded-control px-4 py-2 text-left text-sm transition-colors duration-theme ease-theme",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    active
      ? "border border-primary bg-primary/10 font-semibold text-primary"
      : "border border-transparent text-text-muted hover:bg-primary-muted hover:text-primary",
  ].join(" ");

export const dashboardTableHeadClass =
  "bg-surface text-left text-xs font-medium uppercase tracking-wider text-text-muted";

export const dashboardTableCellClass =
  "whitespace-nowrap px-6 py-4 text-sm text-text";

export const dashboardActionLinkClass =
  "text-primary transition-colors duration-theme hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export const dashboardDangerLinkClass =
  "text-danger transition-colors duration-theme hover:text-danger/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/40";

export const dashboardWarningLinkClass =
  "text-warning transition-colors duration-theme hover:text-warning/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning/40";
