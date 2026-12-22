import type { BufferUnitOptionValue } from "../bufferOptions/bufferUnitOptions";

export type PointListBufferFormInput = {
  distance: number;
  setDistance: (value: number) => void;
  unit: BufferUnitOptionValue;
  setUnit: (value: BufferUnitOptionValue) => void;
  onClear: () => void;
  onCancel: () => void;
  onBuffer: () => void;
};
