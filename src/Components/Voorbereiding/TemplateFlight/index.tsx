import { useState } from "react";
import { useTemplateFlightState } from "./templateFlightStates";
import { renderWizardStep } from "Components/Common/Wizard/renderWizardStep";
import Step1 from "./Steps/Step1";
import Step2 from "./Steps/Step2";
import Step3 from "./Steps/Step3";

export default function TemplateFlight() {
  const { step } = useTemplateFlightState();
  const [name, setName] = useState("");

  return (
    <div className="h-full min-h-0">
      {renderWizardStep(step, {
        1: <Step1 name={name} setName={setName} />,
        2: <Step2 />,
        3: <Step3 name={name} />,
      })}
    </div>
  );
}
