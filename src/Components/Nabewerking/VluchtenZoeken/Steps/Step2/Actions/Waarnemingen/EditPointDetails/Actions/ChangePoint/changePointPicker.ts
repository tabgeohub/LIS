type NamedCandidate = {
  id: number;
  omschrijving?: string | null;
};

export function filterReplacementCandidates<T extends NamedCandidate>(
  points: T[],
  term: string
): T[] {
  const needle = term.trim().toLowerCase();
  if (!needle) return points;
  return points.filter((point) =>
    (point.omschrijving ?? "").toLowerCase().includes(needle)
  );
}

export function canSubmitReplacement(input: {
  selectedId: number | null | undefined;
  loading: boolean;
}): boolean {
  return Boolean(input.selectedId) && !input.loading;
}

export function replacementEmptyMessage(input: {
  candidateCount: number;
  matchCount: number;
}): string | null {
  if (input.matchCount > 0) return null;
  if (input.candidateCount === 0) {
    return "Er zijn geen aandachtspunten beschikbaar om te kiezen.";
  }
  return "Geen aandachtspunten gevonden voor deze zoekterm.";
}

export function canReuseMapFilterOnReplacementList(): boolean {
  return true;
}

export function keepReplacementSelection<T extends { id: number }>(
  selected: T | null,
  candidates: T[]
): T | null {
  if (!selected) return null;
  return candidates.some((point) => point.id === selected.id) ? selected : null;
}
