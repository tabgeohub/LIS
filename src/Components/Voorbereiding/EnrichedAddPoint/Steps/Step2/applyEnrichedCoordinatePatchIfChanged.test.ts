import { describe, expect, it, vi } from "vitest";
import { applyEnrichedCoordinatePatchIfChanged } from "./applyEnrichedCoordinatePatchIfChanged";

function setters() {
  return {
    setLongitude: vi.fn(),
    setLatitude: vi.fn(),
    setXCoord: vi.fn(),
    setYCoord: vi.fn(),
  };
}

describe("enriched coordinate sync patch", () => {
  it("does not write coordinate values that already match the sync patch", () => {
    const patchSetters = setters();

    const applied = applyEnrichedCoordinatePatchIfChanged({
      patch: { longitude: 5.387, latitude: 52.156 },
      xCoord: 0,
      yCoord: 0,
      longitude: 5.387,
      latitude: 52.156,
      setters: patchSetters,
    });

    expect(applied).toBe(false);
    expect(patchSetters.setLongitude).not.toHaveBeenCalled();
    expect(patchSetters.setLatitude).not.toHaveBeenCalled();
    expect(patchSetters.setXCoord).not.toHaveBeenCalled();
    expect(patchSetters.setYCoord).not.toHaveBeenCalled();
  });

  it("writes a WGS patch when the matching fields still differ", () => {
    const patchSetters = setters();

    const applied = applyEnrichedCoordinatePatchIfChanged({
      patch: { longitude: 5.387, latitude: 52.156 },
      xCoord: 0,
      yCoord: 0,
      longitude: 0,
      latitude: 0,
      setters: patchSetters,
    });

    expect(applied).toBe(true);
    expect(patchSetters.setLongitude).toHaveBeenCalledWith(5.387);
    expect(patchSetters.setLatitude).toHaveBeenCalledWith(52.156);
    expect(patchSetters.setXCoord).not.toHaveBeenCalled();
    expect(patchSetters.setYCoord).not.toHaveBeenCalled();
  });
});
