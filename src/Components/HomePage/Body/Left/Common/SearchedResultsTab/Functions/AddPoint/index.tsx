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
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative flex min-h-12 shrink-0 items-center justify-center border-b border-shell-border bg-white px-12 py-2">
        <PanelHelpButton className="absolute left-1 top-1/2 z-30 -translate-y-1/2" />
        <h4 className="text-center text-sm font-semibold text-shell-text">Aandachtspunten toevoegen aan vluchtplan</h4>
      </div>
      {step === 1 && <Step1 setStep={setStep} setFase={setFase} pointCount={pointsData.length} />}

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
