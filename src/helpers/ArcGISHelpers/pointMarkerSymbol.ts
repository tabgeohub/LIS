import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol";
import type { PointSymbolOptions } from "./createPointGraphic";
import {
  LIS_MARKER_BLUE,
  LIS_MARKER_OUTLINE,
  LIS_MARKER_OUTLINE_WIDTH,
  LIS_MARKER_SIZE,
} from "./presentationSymbology";

export const DEFAULT_POINT_SYMBOL_OPTIONS: Required<PointSymbolOptions> = {
  color: LIS_MARKER_BLUE,
  size: LIS_MARKER_SIZE,
  style: "circle",
  outlineColor: LIS_MARKER_OUTLINE,
  outlineWidth: LIS_MARKER_OUTLINE_WIDTH,
};

function pickSymbolOption<K extends keyof Required<PointSymbolOptions>>(
  options: PointSymbolOptions,
  key: K
): Required<PointSymbolOptions>[K] {
  return (options[key] ??
    DEFAULT_POINT_SYMBOL_OPTIONS[key]) as Required<PointSymbolOptions>[K];
}

export function mergePointSymbolOptions(
  symbolOptions: PointSymbolOptions = {}
): Required<PointSymbolOptions> {
  return {
    color: pickSymbolOption(symbolOptions, "color"),
    size: pickSymbolOption(symbolOptions, "size"),
    style: pickSymbolOption(symbolOptions, "style"),
    outlineColor: pickSymbolOption(symbolOptions, "outlineColor"),
    outlineWidth: pickSymbolOption(symbolOptions, "outlineWidth"),
  };
}

export function buildPointMarkerSymbol(
  symbolOptions: PointSymbolOptions = {}
): SimpleMarkerSymbol {
  const finalSymbolOptions = mergePointSymbolOptions(symbolOptions);
  return new SimpleMarkerSymbol({
    color: finalSymbolOptions.color,
    size: finalSymbolOptions.size,
    style: finalSymbolOptions.style,
    outline: {
      color: finalSymbolOptions.outlineColor,
      width: finalSymbolOptions.outlineWidth,
    },
  });
}
