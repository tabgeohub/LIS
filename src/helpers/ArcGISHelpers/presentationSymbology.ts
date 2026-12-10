/**
 * Presentation defaults for ordinary points and polygons.
 * Yellow, red, orange, green, and named status symbols stay unchanged:
 * those colors distinguish hover, selection, buffers, and report state.
 */

export const LIS_MARKER_BLUE: [number, number, number, number] = [
  31, 115, 217, 1,
];

export const LIS_MARKER_OUTLINE: [number, number, number, number] = [
  255, 255, 255, 1,
];

/** 12% brand blue. Within the 8-15% translucent fill range. */
export const LIS_POLYGON_FILL: [number, number, number, number] = [
  31, 115, 217, 0.12,
];

export const LIS_POLYGON_OUTLINE: [number, number, number, number] = [
  31, 115, 217, 1,
];

/** Kept at 12px so hit targets stay the same size as the previous markers. */
export const LIS_MARKER_SIZE = 12;

export const LIS_MARKER_OUTLINE_WIDTH = 1.5;

export const LIS_POLYGON_OUTLINE_WIDTH = 2;
