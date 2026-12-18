import { isDestructiveRibbonTool } from "./lisIconRegistry";

/** Choose lower-priority items that fit after the primary commands and filters. */
export function chooseVisibleRibbonItems(input: {
  available: number;
  widths: Record<string, number>;
  orderedIds: string[];
  requiredIds: string[];
  fixedWidth: number;
  overflowWidth: number;
  gap: number;
}) {
  const { available, widths, orderedIds, requiredIds, fixedWidth, overflowWidth, gap } = input;
  if (!available || orderedIds.some((id) => !widths[id])) return orderedIds;
  const total = fixedWidth + orderedIds.reduce((sum, id) => sum + widths[id] + gap, 0);
  if (total <= available) return orderedIds;
  const visible = new Set(requiredIds);
  let used = fixedWidth + overflowWidth + requiredIds.reduce((sum, id) => sum + (widths[id] ?? 0) + gap, 0);
  for (const id of orderedIds) {
    if (visible.has(id)) continue;
    if (used + widths[id] + gap > available) break;
    visible.add(id);
    used += widths[id] + gap;
  }
  return orderedIds.filter((id) => visible.has(id));
}

/** Overflow commands stay reachable, with deletion kept apart from the others. */
export function groupOverflowItems<T extends { id: string }>(items: T[], visibleIds: string[]) {
  const overflow = items.filter((item) => !visibleIds.includes(item.id));
  return {
    ordinary: overflow.filter((item) => !isDestructiveRibbonTool(item.id)),
    destructive: overflow.filter((item) => isDestructiveRibbonTool(item.id)),
  };
}
