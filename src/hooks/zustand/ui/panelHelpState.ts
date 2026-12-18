import { create } from "zustand";

export type PanelHelpEntry = {
  id: number;
  sentences: string[];
};

let nextHelpId = 1;

export function normalizePanelHelp(
  text: string | string[] | null | undefined
): string[] {
  const values = Array.isArray(text) ? text : text ? [text] : [];
  return values.map((value) => value.trim()).filter(Boolean);
}

export function currentPanelHelp(entries: PanelHelpEntry[]): string[] {
  return entries.at(-1)?.sentences ?? [];
}

export const usePanelHelpState = create<{
  entries: PanelHelpEntry[];
  push: (sentences: string[]) => number;
  update: (id: number, sentences: string[]) => void;
  remove: (id: number) => void;
}>((set) => ({
  entries: [],
  push: (sentences) => {
    const id = nextHelpId;
    nextHelpId += 1;
    set((state) => ({ entries: [...state.entries, { id, sentences }] }));
    return id;
  },
  update: (id, sentences) =>
    set((state) => ({
      entries: state.entries.map((entry) =>
        entry.id === id ? { ...entry, sentences } : entry
      ),
    })),
  remove: (id) =>
    set((state) => ({
      entries: state.entries.filter((entry) => entry.id !== id),
    })),
}));
