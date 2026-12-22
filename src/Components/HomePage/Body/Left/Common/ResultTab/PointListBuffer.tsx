import { useState } from "react";
import type { BufferUnitOptionValue } from "../bufferOptions/bufferUnitOptions";
import { PointListBufferForm } from "./PointListBufferForm";
import { usePointListBufferActions } from "./usePointListBufferActions";

export default function PointListBuffer({
  setFase,
}: {
  setFase: (value: string) => void;
}) {
  const [distance, setDistance] = useState(0);
  const [unit, setUnit] = useState<BufferUnitOptionValue>("kilometers");
  const actions = usePointListBufferActions({ distance, unit, setFase });

  return (
    <PointListBufferForm
      distance={distance}
      setDistance={setDistance}
      unit={unit}
      setUnit={setUnit}
      onClear={actions.onClear}
      onCancel={actions.onCancel}
      onBuffer={actions.onBuffer}
    />
  );
}
