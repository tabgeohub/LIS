import { classNames } from "helpers/dom/classNames";

/**
 * Compact ribbon. Buttons size to their label so Dutch words are not clipped.
 * Icons stay 20px (18px below 1280px) inside a 24px box.
 */

export const ribbonTrayClass =
  "flex w-full items-stretch border-b border-shell-border bg-shell-ribbon";

export const ribbonScrollClass =
  "lis-ribbon-scroll min-w-0 flex-1 overflow-x-auto overflow-y-hidden";

export const ribbonRowClass = "flex w-full min-w-max items-stretch";

export const ribbonGroupClass =
  "flex flex-col justify-between border-r border-shell-border px-2 py-1";

export const ribbonGroupTrailClass =
  "ml-auto border-r-0 border-l border-shell-border";

export const ribbonToolsRowClass = "flex flex-1 items-start gap-1";

export const ribbonGroupLabelClass =
  "pb-0.5 text-center text-xs font-medium leading-4 text-shell-caption";

export const ribbonNewBadgeClass =
  "pointer-events-none absolute -right-1 -top-1 z-10 rounded-full bg-primary px-1.5 py-px text-[8px] font-bold uppercase leading-tight text-white";

export const ribbonToolIconClass = "lis-ribbon-icon";

export const ribbonToolLabelClass =
  "lis-ribbon-label w-full text-center text-[13px] font-medium leading-[1.35] break-normal hyphens-none";

export function ribbonToolBtnClass(input: {
  selected: boolean;
  disabled?: boolean;
  danger?: boolean;
  loading?: boolean;
}): string {
  const selected = Boolean(input.selected) && !input.disabled;

  return classNames(
    "lis-ribbon-tool relative flex w-max min-w-[88px] max-w-[176px] shrink-0 flex-col items-center gap-1.5 rounded-md border border-transparent px-2 py-1.5 text-center font-medium transition-colors duration-[120ms] motion-reduce:transition-none",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2E73]",
    input.disabled
      ? "cursor-not-allowed text-shell-disabled"
      : selected && input.danger
        ? "cursor-pointer border-primary bg-shell-selected text-shell-danger active:bg-[#d7e6f5]"
        : selected
          ? "cursor-pointer border-primary bg-shell-selected text-shell-selected-text active:bg-[#d7e6f5]"
          : input.danger
            ? "cursor-pointer text-shell-danger hover:bg-shell-hover active:bg-[#d7e6f5]"
            : "cursor-pointer text-shell-label hover:bg-shell-hover active:bg-[#d7e6f5]",
    input.loading && "cursor-progress"
  );
}
