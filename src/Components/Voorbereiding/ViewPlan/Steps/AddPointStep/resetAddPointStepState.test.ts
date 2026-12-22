import { describe, expect, it, vi } from "vitest";
import { resetAddPointFormState } from "./resetAddPointStepState";

function layer() {
  return { removeAll: vi.fn() };
}

describe("reset add-point form state", () => {
  it("clears the red preview layer used by map click and coordinate preview", () => {
    const graphicsLayer = layer();
    const graphicsLayerHover = layer();
    const redGraphicsLayer = layer();

    resetAddPointFormState({
      graphicsLayer: graphicsLayer as never,
      graphicsLayerHover: graphicsLayerHover as never,
      redGraphicsLayer: redGraphicsLayer as never,
      setOpenTable: vi.fn(),
      setOpenFilter: vi.fn(),
      setAddPointStep: vi.fn(),
      setXCoord: vi.fn(),
      setYCoord: vi.fn(),
      setLatitude: vi.fn(),
      setLongitude: vi.fn(),
      setCoordinateSystem: vi.fn(),
      setVertrouwelijk: vi.fn(),
      setHerhalen: vi.fn(),
      setOmschrijving: vi.fn(),
      setActiviteit: vi.fn(),
      setOrganisatie: vi.fn(),
      setSpecifiekLettenOp: vi.fn(),
      setCurrentPoint: vi.fn(),
    });

    expect(graphicsLayer.removeAll).toHaveBeenCalledOnce();
    expect(graphicsLayerHover.removeAll).toHaveBeenCalledOnce();
    expect(redGraphicsLayer.removeAll).toHaveBeenCalledOnce();
  });
});
