export {
  addPointBodyClass as enrichedAddPointBodyClass,
  addPointCoordinateCardClass as enrichedAddPointCoordinateCardClass,
  addPointCoordinateFieldClass as enrichedAddPointCoordinateFieldClass,
  addPointCoordinateLabelClass as enrichedAddPointCoordinateLabelClass,
  addPointCoordinatePairClass as enrichedAddPointCoordinatePairClass,
  addPointFooterClass as enrichedAddPointFooterClass,
  addPointLocationCardClass as enrichedAddPointLocationCardClass,
  addPointLocationInstructionClass as enrichedAddPointInstructionClass,
  addPointLocationPinClass as enrichedAddPointLocationPinClass,
  addPointSearchShellClass as enrichedAddPointSearchShellClass,
  addPointSelectedPanelClass as enrichedAddPointSelectedClass,
  addPointShellClass as enrichedAddPointShellClass,
  addPointWarningClass as enrichedAddPointWarningClass,
  addPointWarningIconClass as enrichedAddPointWarningIconClass,
} from "Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome";

export const enrichedAddPointTileClass =
  "flex min-h-11 items-center justify-center gap-2 rounded-control border px-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none";

export const enrichedAddPointTileSelectedClass =
  "border-primary bg-shell-selected text-shell-selected-text";

export const enrichedAddPointTileIdleClass =
  "border-shell-border bg-white text-shell-text hover:bg-shell-hover";

export const enrichedAddPointStatusClass =
  "text-sm leading-[22px] text-shell-label empty:hidden";

export const enrichedAddPointSelectedSummaryClass =
  "mt-0.5 text-sm leading-[22px] tabular-nums text-shell-label [overflow-wrap:anywhere]";

export const enrichedAddPointErrorClass =
  "text-sm leading-[22px] text-shell-danger";

export const enrichedAddPointStep3BodyClass =
  "thin-scrollbar min-h-0 flex-1 overflow-y-auto p-3";
