import { useState } from "react";
import { useTabState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import useDrawYellowMarkers from "hooks/hover-click/useDrawYellowMarkers";
import { useAddToPlanSketch } from "./useAddToPlanSketch";
import { AddToPlanHeader } from "./AddToPlanHeader";
import { AddToPlanSteps } from "./AddToPlanSteps";

export default function AddToPlan() {
  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const [answer, setAnswer] = useState("radio2");
  const [step, setStep] = useState(1);
  const { polygonPoints } = usePointsStore();

  useDrawYellowMarkers({
    selectedPointIds: polygonPoints?.map((p) => p.id) || [],
    points: polygonPoints || [],
  });
  useAddToPlanSketch(step);

  return (
    <div>
      <AddToPlanHeader
        onClose={() => {
          setSelectedTab("none");
          setSelectedBottomTab("Kaartlagenlijst");
        }}
      />
      <div className="p-lis-section">
        <AddToPlanSteps
          step={step}
          answer={answer}
          setAnswer={setAnswer}
          setStep={setStep}
        />
      </div>
    </div>
  );
}
