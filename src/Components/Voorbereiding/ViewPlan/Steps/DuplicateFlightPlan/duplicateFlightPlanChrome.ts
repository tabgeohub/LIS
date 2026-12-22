export const duplicateFlightPlanShellClass =
  "flex h-full min-h-0 flex-col bg-shell-ribbon";

export const duplicateFlightPlanBodyClass =
  "thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto bg-shell-ribbon p-3";

export const duplicateFlightPlanFooterClass =
  "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-shell-border bg-white p-3";

export const duplicateFlightPlanCardClass =
  "space-y-3 rounded-card border border-shell-border bg-white p-3";

export const duplicateFlightPlanHeadingClass =
  "text-sm font-semibold leading-[22px] text-shell-text";

export const duplicateFlightPlanLabelClass =
  "block text-sm font-medium leading-[22px] text-shell-label";

export const duplicateFlightPlanStackedFieldClass =
  "flex min-w-0 w-full flex-col items-stretch gap-1";

export const duplicateFlightPlanFieldClass = "inputClass !min-h-10 w-full";

export const duplicateFlightPlanWarningClass =
  "text-sm leading-[22px] text-shell-danger";

export const duplicateFlightPlanFieldGroups = [
  {
    title: "Vluchtplan",
    labels: ["Vluchtnummer", "Aanmaker", "Aanmaaldatum", "Omschrijving"],
  },
  {
    title: "Vluchtgegevens",
    labels: [
      "Piloot",
      "Waarnemer",
      "Inspectiedatum",
      "Type luchtvaartuig",
      "Aantal passagiers",
    ],
  },
  {
    title: "Aanvullende gegevens",
    labels: ["Doel en hoofdthema", "Aanvullende info", "Geplande vliegduur"],
  },
] as const;
