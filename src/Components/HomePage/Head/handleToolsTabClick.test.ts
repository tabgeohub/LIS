import { describe, expect, it, vi } from "vitest";
import { handleToolsTabClick } from "./handleToolsTabClick";
import type { IconType } from "react-icons";

function createInput(
  overrides: Partial<Parameters<typeof handleToolsTabClick>[0]> = {}
) {
  return {
    item: {
      id: "exporteer" as const,
      label: "Exporteer kaart",
      icon: (() => null) as IconType,
      disabled: false,
    },
    mapView: null,
    graphicsLayer: null,
    graphicsLayerHover: null,
    redGraphicsLayer: null,
    resetFeatures: vi.fn(),
    setOpenExporter: vi.fn(),
    setOpenUploader: vi.fn(),
    setOpenBevragen: vi.fn(),
    setSelectedTab: vi.fn(),
    setOpenSideBar: vi.fn(),
    ...overrides,
  };
}

describe("handleToolsTabClick", () => {
  it("closes the left panel before opening Exporteer kaart", () => {
    const input = createInput();

    handleToolsTabClick(input);

    expect(input.setSelectedTab).toHaveBeenCalledWith("none");
    expect(input.setOpenSideBar).toHaveBeenCalledWith(false);
    expect(input.setOpenExporter).toHaveBeenCalledWith(true);
  });

  it("closes the left panel before opening Uploaden", () => {
    const input = createInput({
      item: {
        id: "uploaden",
        label: "Uploaden",
        icon: (() => null) as IconType,
        disabled: false,
      },
    });

    handleToolsTabClick(input);

    expect(input.setSelectedTab).toHaveBeenCalledWith("none");
    expect(input.setOpenSideBar).toHaveBeenCalledWith(false);
    expect(input.setOpenUploader).toHaveBeenCalledWith(true);
  });
});
