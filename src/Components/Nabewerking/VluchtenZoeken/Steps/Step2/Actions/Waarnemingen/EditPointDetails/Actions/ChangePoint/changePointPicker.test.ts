import { describe, expect, it } from "vitest";
import {
  canReuseMapFilterOnReplacementList,
  canSubmitReplacement,
  filterReplacementCandidates,
  keepReplacementSelection,
  replacementEmptyMessage,
} from "./changePointPicker";
import {
  changePointCardClass,
  changePointEmptyClass,
  changePointFooterClass,
  changePointListClass,
  changePointMapFilterButtonClass,
  changePointPinTileClass,
  changePointSearchClass,
  changePointSearchIconClass,
  changePointSearchShellClass,
  changePointSearchWrapClass,
  changePointShellClass,
  changePointTitleClass,
} from "./changePointChrome";

const candidates = [
  { id: 1, omschrijving: "Brug controleren" },
  { id: 2, omschrijving: "Dijk meten" },
  { id: 3, omschrijving: "Brugpijler" },
];

describe("replacement picker behaviour", () => {
  it("filters the current candidate list by attention-point name", () => {
    expect(
      filterReplacementCandidates(candidates, "brug").map((point) => point.id)
    ).toEqual([1, 3]);
    expect(filterReplacementCandidates(candidates, "").map((point) => point.id)).toEqual(
      [1, 2, 3]
    );
  });

  it("disables Volgende until a replacement is selected and while the update runs", () => {
    expect(canSubmitReplacement({ selectedId: null, loading: false })).toBe(
      false
    );
    expect(canSubmitReplacement({ selectedId: 4, loading: true })).toBe(false);
    expect(canSubmitReplacement({ selectedId: 4, loading: false })).toBe(true);
  });

  it("explains an empty candidate list and an empty search result", () => {
    expect(replacementEmptyMessage({ candidateCount: 0, matchCount: 0 })).toBe(
      "Er zijn geen aandachtspunten beschikbaar om te kiezen."
    );
    expect(replacementEmptyMessage({ candidateCount: 3, matchCount: 0 })).toBe(
      "Geen aandachtspunten gevonden voor deze zoekterm."
    );
    expect(replacementEmptyMessage({ candidateCount: 3, matchCount: 2 })).toBe(
      null
    );
  });

  it("reuses the map filter on this candidate list without writing the global points store", () => {
    expect(canReuseMapFilterOnReplacementList()).toBe(true);
  });

  it("clears the replacement when the map filter removes that point from the list", () => {
    expect(keepReplacementSelection(candidates[1], candidates)?.id).toBe(2);
    expect(
      keepReplacementSelection(
        { id: 9, omschrijving: "Verdwenen" },
        candidates
      )
    ).toBe(null);
    expect(keepReplacementSelection(null, candidates)).toBe(null);
  });
});

describe("replacement picker chrome", () => {
  it("fills the side panel with a 40 px search control and one scrolling card list", () => {
    expect(changePointShellClass).toContain("flex");
    expect(changePointShellClass).toContain("h-full");
    expect(changePointShellClass).toContain("min-h-0");
    expect(changePointShellClass).toContain("flex-col");
    expect(changePointSearchWrapClass).toContain("flex");
    expect(changePointSearchWrapClass).toContain("items-center");
    expect(changePointSearchShellClass).toContain("min-h-10");
    expect(changePointSearchShellClass).toContain("flex-1");
    expect(changePointSearchShellClass).not.toContain("w-full");
    expect(changePointSearchClass).toContain("min-h-10");
    expect(changePointSearchIconClass).toContain("size-[18px]");
    expect(changePointMapFilterButtonClass).toContain("size-10");
    expect(changePointMapFilterButtonClass).toContain("shrink-0");
    expect(changePointListClass).toContain("min-h-0");
    expect(changePointListClass).toContain("flex-1");
    expect(changePointListClass).toContain("overflow-y-auto");
    expect(changePointListClass).toContain("gap-2");
    expect(changePointListClass).toContain("p-3");
    expect(changePointFooterClass).toContain("flex-wrap");
    expect(changePointFooterClass).toContain("border-t");
    expect(changePointFooterClass).not.toContain("overflow-x-auto");
  });

  it("shows each candidate as a white card with a 40 px pin tile and 16 px title", () => {
    const idle = changePointCardClass(false);
    const selected = changePointCardClass(true);

    expect(idle).toContain("rounded-card");
    expect(idle).toContain("border-shell-border");
    expect(idle).toContain("bg-white");
    expect(idle).not.toContain("border-b");
    expect(selected).toContain("bg-shell-selected");
    expect(selected).toContain("text-shell-selected-text");
    expect(selected).toContain("border-primary");
    expect(changePointPinTileClass).toContain("size-10");
    expect(changePointPinTileClass).toContain("bg-blue-50");
    expect(changePointTitleClass).toContain("text-sm");
    expect(changePointTitleClass).toContain("font-semibold");
    expect(changePointEmptyClass).toContain("text-sm");
    expect(changePointEmptyClass).toContain("rounded-card");
  });
});
