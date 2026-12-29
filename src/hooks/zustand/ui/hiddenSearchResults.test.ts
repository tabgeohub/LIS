import { beforeEach, describe, expect, it } from "vitest";
import { useHiddenSearchResults, withoutHidden } from "./hiddenSearchResults";

const items = [{ id: 1 }, { id: 2 }, { id: 3 }];

describe("hidden search results", () => {
  beforeEach(() => useHiddenSearchResults.getState().reset());

  it("hides a point without hiding a plan that has the same id", () => {
    useHiddenSearchResults.getState().hidePoint(2);

    const { pointIds, planIds } = useHiddenSearchResults.getState();
    expect(withoutHidden(items, pointIds)).toEqual([{ id: 1 }, { id: 3 }]);
    expect(withoutHidden(items, planIds)).toEqual(items);
  });

  it("hides a plan without hiding a point that has the same id", () => {
    useHiddenSearchResults.getState().hidePlan(3);

    const { pointIds, planIds } = useHiddenSearchResults.getState();
    expect(withoutHidden(items, planIds)).toEqual([{ id: 1 }, { id: 2 }]);
    expect(withoutHidden(items, pointIds)).toEqual(items);
  });

  it("matches ids that arrive as strings", () => {
    useHiddenSearchResults.getState().hidePlan("3");

    expect(
      withoutHidden(items, useHiddenSearchResults.getState().planIds)
    ).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it("shows everything again after a reset", () => {
    useHiddenSearchResults.getState().hidePoint(1);
    useHiddenSearchResults.getState().hidePlan(1);
    useHiddenSearchResults.getState().reset();

    const { pointIds, planIds } = useHiddenSearchResults.getState();
    expect(withoutHidden(items, pointIds)).toEqual(items);
    expect(withoutHidden(items, planIds)).toEqual(items);
  });
});
