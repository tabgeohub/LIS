import type { EnrichedPointType } from "Types";
import type { StepContentListSelectionProps } from "./stepContentListSelectionProps";

export type StepContentViewProps = StepContentListSelectionProps & {
  herhalen: boolean;
  openFilter: boolean;
  setFilteredPoints: (value: EnrichedPointType[]) => void;
};
