import Step1 from "./Step1";
import Step2 from "./Step2";
import { useDrawingStore } from "Components/Voorbereiding/DrawingTool/useDrawingStore";
import { useMapViewState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { renderWizardStep } from "Components/Common/Wizard/renderWizardStep";
import { useDrawingToolRootLifecycle } from "./helpers/useDrawingToolLifecycle";

export default function DrawingTool() {
  const { step, setStep, clear } = useDrawingStore();
  const { mapView } = useMapViewState();
  const { selectedTab } = useTabState();

  useDrawingToolRootLifecycle({
    mapView,
    selectedTab,
    clear,
    setStep,
  });

  return (
    <div className="flex h-full min-h-0 flex-col">
      {renderWizardStep(step, {
        1: <Step1 />,
        2: <Step2 />,
      })}
    </div>
  );
}
