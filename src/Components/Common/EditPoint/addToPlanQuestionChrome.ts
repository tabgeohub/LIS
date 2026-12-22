export const addToPlanBodyClass =
  "thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto bg-shell-ribbon p-3";

export const addToPlanFooterClass =
  "flex w-full shrink-0 flex-wrap items-center justify-end gap-2 border-t border-shell-border bg-white p-3";

export const addToPlanQuestionCardClass =
  "space-y-3 rounded-card border border-shell-border bg-white p-3";

export const addToPlanLegendClass =
  "px-1 text-sm font-semibold leading-[22px] text-shell-text";

export const addToPlanChoiceListClass = "flex flex-col gap-2";

export function addToPlanChoiceRowClass(selected: boolean) {
  return [
    "flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-control border px-3 text-sm leading-[22px]",
    "focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
    selected
      ? "border-primary bg-shell-selected font-medium text-shell-selected-text"
      : "border-shell-border bg-white text-shell-text hover:bg-shell-hover",
  ].join(" ");
}
