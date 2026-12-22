import type { SpatialReference } from "Types";

export const addPointShellClass =
  "flex h-full min-h-0 flex-col bg-shell-ribbon";

export const addPointBodyClass =
  "thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto bg-shell-ribbon p-3";

export const addPointFooterClass =
  "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-shell-border bg-white p-3";

export const addPointLocationCardClass =
  "flex items-start gap-3 rounded-card border border-shell-border bg-white p-3";

export const addPointLocationPinClass =
  "grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-primary";

export const addPointLocationInstructionClass =
  "min-w-0 text-sm leading-[22px] text-shell-text";

export const addPointSearchShellClass =
  "w-full min-w-0 [--calcite-autocomplete-input-corner-radius:var(--lis-radius-control)] [--calcite-autocomplete-input-border-color:var(--lis-border)] [&_.esri-search]:w-full [&_.esri-search__container]:min-w-0 [&_.esri-search__input]:min-h-10 [&_.esri-search__input]:min-w-0 [&_.esri-search__input]:w-full";

export const addPointWarningClass =
  "flex items-start gap-2 rounded-card border border-[#FDE68A] bg-[#FFFBEB] p-3 text-sm leading-[22px] text-[#78350F]";

export const addPointWarningIconClass = "mt-0.5 size-5 shrink-0";

export const addPointSelectedPanelClass =
  "rounded-card border border-[#1F73D9] bg-[#EFF6FF] p-3 text-sm leading-[22px] text-shell-selected-text";

export const addPointCoordinateCardClass =
  "space-y-3 rounded-card border border-shell-border bg-white p-3";

export const addPointCoordinateLabelClass =
  "block text-sm font-medium text-shell-label";

export const addPointCoordinateFieldClass =
  "inputClass min-h-10 w-full tabular-nums";

export const addPointCoordinatePairClass =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,132px),1fr))] gap-2";

const COORDINATE_FIELD_MIN_WIDTH_PX = 132;
const COORDINATE_PAIR_GAP_PX = 8;

export function canLayoutCoordinatePairInTwoColumns(contentWidthPx: number) {
  return (
    contentWidthPx >=
    COORDINATE_FIELD_MIN_WIDTH_PX * 2 + COORDINATE_PAIR_GAP_PX
  );
}

export function formatAddPointSelection(point: {
  coordinateSystem: SpatialReference;
  xCoord: number;
  yCoord: number;
  longitude: number;
  latitude: number;
}) {
  if (point.coordinateSystem === "WGS84") {
    return `WGS84 · ${point.latitude.toFixed(6)}°, ${point.longitude.toFixed(6)}°`;
  }
  return `RD · X ${point.xCoord.toFixed(2)} · Y ${point.yCoord.toFixed(2)}`;
}
