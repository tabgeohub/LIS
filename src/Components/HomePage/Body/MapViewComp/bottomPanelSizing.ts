export const COMPACT_PANEL_FRACTION = 0.55;
export const EXPANDED_PANEL_FRACTION = 0.9;
export const MIN_MAP_HEIGHT = 180;
export const MIN_TABLE_HEIGHT = 120;

export type BottomPanelLayout = {
  workspaceHeight: number;
  tableHeight: number;
  mapHeight: number;
  minTableHeight: number;
  maxTableHeight: number;
};

export function resolveBottomPanelLayout(input: {
  workspaceHeight: number;
  openTable: boolean;
  panelFraction: number;
}): BottomPanelLayout | null {
  const height = input.workspaceHeight;
  if (!Number.isFinite(height) || height <= 0) return null;
  if (!input.openTable) {
    return { workspaceHeight: height, tableHeight: 0, mapHeight: height, minTableHeight: 0, maxTableHeight: 0 };
  }
  if (height < MIN_TABLE_HEIGHT + MIN_MAP_HEIGHT) {
    const tableHeight = height * 0.4;
    return { workspaceHeight: height, tableHeight, mapHeight: height - tableHeight, minTableHeight: tableHeight, maxTableHeight: tableHeight };
  }
  const minTableHeight = MIN_TABLE_HEIGHT;
  const maxTableHeight = height - MIN_MAP_HEIGHT;
  const fraction = Number.isFinite(input.panelFraction) ? input.panelFraction : COMPACT_PANEL_FRACTION;
  const tableHeight = Math.max(minTableHeight, Math.min(maxTableHeight, Math.round(height * fraction)));
  return { workspaceHeight: height, tableHeight, mapHeight: height - tableHeight, minTableHeight, maxTableHeight };
}

export function fractionForTableHeight(height: number, layout: BottomPanelLayout): number {
  const bounded = Math.max(layout.minTableHeight, Math.min(layout.maxTableHeight, height));
  return bounded / layout.workspaceHeight;
}
