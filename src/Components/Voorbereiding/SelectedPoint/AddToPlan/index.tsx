import { useEffect, useRef, useState } from "react";
import { useTabState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useMapViewState } from "hooks/zustand/ui";
import { usePointsStore } from "hooks/features";
import useDrawYellowMarkers from "hooks/hover-click/useDrawYellowMarkers";
import { useAddToPlanSketch } from "./useAddToPlanSketch";
import { AddToPlanHeader } from "./AddToPlanHeader";
import { AddToPlanSteps } from "./AddToPlanSteps";
import { addToPlanShellClass } from "./addToPlanChrome";

export default function AddToPlan() {
  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { yellowGraphicsLayer } = useMapViewState();
  const [answer, setAnswer] = useState("radio2");
  const [step, setStep] = useState(1);
  const { polygonPoints, setPolygonPoints } = usePointsStore();
  const yellowGraphicsLayerRef = useRef(yellowGraphicsLayer);
  yellowGraphicsLayerRef.current = yellowGraphicsLayer;

  useDrawYellowMarkers({
    selectedPointIds: polygonPoints?.map((p) => p.id) || [],
    points: polygonPoints || [],
  });
  useAddToPlanSketch(step);

  useEffect(
    () => () => {
      yellowGraphicsLayerRef.current?.removeAll();
      setPolygonPoints([]);
    },
    // Cleanup only when the add-to-plan panel unmounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <div className={addToPlanShellClass}>
      <AddToPlanHeader
        onClose={() => {
          setSelectedTab("none");
          setSelectedBottomTab("Kaartlagenlijst");
        }}
      />
      <AddToPlanSteps
        step={step}
        answer={answer}
        setAnswer={setAnswer}
        setStep={setStep}
      />
    </div>
  );
}
