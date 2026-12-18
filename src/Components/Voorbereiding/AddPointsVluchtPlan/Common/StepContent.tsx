import type { EnrichedPointType, FlightPlanType } from "Types";
import { useStepContentHooks } from "./useStepContentHooks";
import { StepContentView } from "./StepContentView";

interface StepContentProps {
  herhalen: boolean;
  selectedPoints: number[];
  setSelectedPoints: (value: number[]) => void;
  filteredPoints: EnrichedPointType[];
  setFilteredPoints: (value: EnrichedPointType[]) => void;
  openFilter: boolean;
  setOpenFilter: (value: boolean) => void;
  selectedPlan: FlightPlanType | null;
  buttons: React.ReactNode;
}

export default function StepContent(props: StepContentProps) {
  const model = useStepContentHooks(props);
  return <StepContentView {...props} {...model} />;
}
