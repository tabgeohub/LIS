import { create } from "zustand";

/**
 * Search results the user removed from the current list. Display state only:
 * nothing is deleted, and the items return with the next search.
 */
export const useHiddenSearchResults = create<{
  pointIds: number[];
  planIds: number[];
  hidePoint: (id: number | string) => void;
  hidePlan: (id: number | string) => void;
  reset: () => void;
}>((set) => ({
  pointIds: [],
  planIds: [],
  hidePoint: (id) =>
    set((state) => ({ pointIds: [...state.pointIds, Number(id)] })),
  hidePlan: (id) =>
    set((state) => ({ planIds: [...state.planIds, Number(id)] })),
  reset: () => set({ pointIds: [], planIds: [] }),
}));

export function withoutHidden<T extends { id: number }>(
  items: T[],
  hiddenIds: number[]
): T[] {
  return items.filter((item) => !hiddenIds.includes(Number(item.id)));
}
