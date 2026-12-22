export const changePointShellClass =
  "relative flex h-full min-h-0 flex-col bg-shell-ribbon";

export const changePointSearchWrapClass =
  "flex shrink-0 items-center gap-1.5 px-3 pt-3";

export const changePointSearchShellClass =
  "flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-control border border-shell-border bg-white px-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25";

export const changePointMapFilterButtonClass =
  "grid size-10 shrink-0 place-items-center rounded-control text-shell-label hover:bg-shell-hover hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const changePointSearchIconClass = "size-[18px] shrink-0 text-shell-label";

export const changePointSearchClass =
  "min-h-10 min-w-0 flex-1 bg-transparent text-sm leading-[22px] text-shell-text outline-none placeholder:text-shell-caption";

export const changePointListClass =
  "thin-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3";

export const changePointEmptyClass =
  "rounded-card border border-shell-border bg-white p-3 text-sm leading-[22px] text-shell-label";

export const changePointFooterClass =
  "flex w-full shrink-0 flex-wrap items-center gap-2 border-t border-shell-border bg-white p-3";

export const changePointPinTileClass =
  "grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-primary";

export const changePointTitleClass =
  "min-w-0 break-words text-sm font-semibold leading-[22px] text-shell-text";

export const changePointMetaClass =
  "text-sm font-normal leading-[22px] text-shell-label";

export function changePointCardClass(selected: boolean): string {
  return [
    "flex w-full min-w-0 items-start gap-3 rounded-card border p-3 text-left",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    selected
      ? "border-primary bg-shell-selected text-shell-selected-text"
      : "border-shell-border bg-white text-shell-text hover:bg-shell-hover",
  ].join(" ");
}
