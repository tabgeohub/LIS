import { create } from "zustand";
import { createEnrichedPointActions } from "./enrichedPointStateActions";
import { initialEnrichedPointValues } from "./enrichedPointStateDefaults";
import { EnrichedPointState } from "./enrichedPointStateTypes";
import type { Location } from "../helpers/pointLocation";

export { initialEnrichedPointValues } from "./enrichedPointStateDefaults";
export type { EnrichedPointState } from "./enrichedPointStateTypes";

export const useEnrichedPointState = create<EnrichedPointState>((set) => ({
  ...initialEnrichedPointValues,
  ...createEnrichedPointActions(set),
}));

// Publish the two coordinate systems together so an incomplete edit cannot reuse an old pin.
export function setPointLocation(location: Location | null) {
  const { xCoord, yCoord, longitude, latitude } = location ?? initialEnrichedPointValues;
  useEnrichedPointState.setState({
    xCoord, yCoord, longitude, latitude, currentPoint: { x: xCoord, y: yCoord },
  });
}
