export type PanelWidths = { left: number; right: number };

export function workspaceMapReserve(width: number) {
  return Math.min(240, width * 0.4);
}

export function workspacePanelsNeedSwitch(input: {
  width: number;
  leftOpen: boolean;
  rightOpen: boolean;
}) {
  if (!input.leftOpen || !input.rightOpen) return false;
  return input.width - workspaceMapReserve(input.width) < 360;
}

export function resolveWorkspacePanelWidths(input: {
  width: number;
  desired: PanelWidths;
  leftOpen: boolean;
  rightOpen: boolean;
}): PanelWidths {
  const available = Math.max(0, input.width - workspaceMapReserve(input.width));
  const left = input.leftOpen ? Math.max(0, input.desired.left) : 0;
  const right = input.rightOpen ? Math.max(0, input.desired.right) : 0;
  const total = left + right;
  if (total <= available || total === 0) return { left, right };
  return { left: available * left / total, right: available * right / total };
}
