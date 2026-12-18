import { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import { EnrichedPointType, FlightPlanType } from "Types";
import { PanelHelpButton } from "Components/HomePage/Body/Left/Common/PanelHelp/PanelHelpButton";

export default function AddPoint({
  setFase,
  flightPlansData,
  pointsData,
}: {
  setFase: (value: string) => void;
  flightPlansData: FlightPlanType[];
  pointsData: EnrichedPointType[];
}) {
  const [step, setStep] = useState<number>(1);

  return (
    <div>
      <div className="relative flex min-h-8 items-center px-2">
        <PanelHelpButton className="absolute left-1 top-1/2 z-30 -translate-y-1/2" />
      </div>
      {step === 1 && <Step1 setStep={setStep} setFase={setFase} />}

      {step === 2 && (
        <Step2
          setStep={setStep}
          setFase={setFase}
          flightPlansData={flightPlansData}
          pointsData={pointsData}
        />
      )}
    </div>
  );
}
