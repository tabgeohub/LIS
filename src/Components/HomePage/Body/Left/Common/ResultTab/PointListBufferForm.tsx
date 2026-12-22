import { BufferOptionsForm } from "../bufferOptions/BufferOptionsForm";
import type { PointListBufferFormInput } from "./PointListBufferFormTypes";

export function PointListBufferForm(input: PointListBufferFormInput) {
  return (
    <BufferOptionsForm
      distance={input.distance}
      setDistance={input.setDistance}
      unit={input.unit}
      setUnit={input.setUnit}
      onClear={input.onClear}
      onCancel={input.onCancel}
      onBuffer={input.onBuffer}
    />
  );
}
