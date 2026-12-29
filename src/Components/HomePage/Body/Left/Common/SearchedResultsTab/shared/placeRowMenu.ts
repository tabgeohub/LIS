const EDGE = 8;
const PANEL_INSET = 4;
const MAX_WIDTH = 360;
const MAX_HEIGHT = 400;

export type RowMenuPlacement = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
};

export function rowMenuWidth(panelWidth: number, viewportWidth: number): number {
  return Math.min(MAX_WIDTH, panelWidth - 2 * PANEL_INSET, viewportWidth - 2 * EDGE);
}

/**
 * Viewport position for a result row's menu: below the row with its right edge
 * inside the panel, above it when only that fits.
 */
export function placeRowMenu(input: {
  row: { top: number; bottom: number };
  panel: { right: number; width: number };
  viewport: { width: number; height: number };
  contentHeight: number;
}): RowMenuPlacement {
  const { row, panel, viewport } = input;
  const width = rowMenuWidth(panel.width, viewport.width);
  const left = Math.max(
    // A panel on the screen edge keeps only its own inset.
    PANEL_INSET,
    Math.min(panel.right - PANEL_INSET - width, viewport.width - EDGE - width)
  );
  const maxHeight = Math.min(Math.floor(viewport.height * 0.55), MAX_HEIGHT);
  const height = Math.min(input.contentHeight, maxHeight);
  const lowest = viewport.height - EDGE - height;

  let top = row.bottom;
  if (top > lowest) {
    const above = row.top - height;
    top = Math.max(EDGE, above >= EDGE ? Math.min(above, lowest) : lowest);
  }
  return { top, left, width, maxHeight };
}
