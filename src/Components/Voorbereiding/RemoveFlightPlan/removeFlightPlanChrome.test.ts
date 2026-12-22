import { describe, expect, it } from "vitest";
import type { FlightPlanType } from "Types";
import { visibleRemovePlans } from "./removeFlightPlanFilterEffects";
import {
  removeFlightPlanAllPlansCheckboxClass,
  removeFlightPlanAllPlansLabelClass,
  removeFlightPlanAllPlansRowClass,
  removeFlightPlanEmptyCardClass,
  removeFlightPlanEmptyIconClass,
  removeFlightPlanListClass,
  removeFlightPlanLoadingClass,
} from "./removeFlightPlanChrome";
import { resolveRemoveFlightPlanListView } from "./resolveRemoveFlightPlanListView";

const plan = (id: number, status: string): FlightPlanType =>
  ({ id, status, vluchtnummer: `VL${id}` }) as FlightPlanType;

describe("remove flight-plan list chrome", () => {
  it("gives Alle vluchtplannen a 44 px full-row toolbar with a 16 px primary checkbox", () => {
    expect(removeFlightPlanAllPlansRowClass).toContain("min-h-11");
    expect(removeFlightPlanAllPlansRowClass).toContain("w-full");
    expect(removeFlightPlanAllPlansRowClass).toContain("px-3");
    expect(removeFlightPlanAllPlansRowClass).toContain("gap-2");
    expect(removeFlightPlanAllPlansRowClass).toContain("bg-white");
    expect(removeFlightPlanAllPlansRowClass).toContain("border-shell-border");
    expect(removeFlightPlanAllPlansRowClass).toContain("cursor-pointer");
    expect(removeFlightPlanAllPlansCheckboxClass).toContain("h-4");
    expect(removeFlightPlanAllPlansCheckboxClass).toContain("w-4");
    expect(removeFlightPlanAllPlansCheckboxClass).toContain("accent-primary");
    expect(removeFlightPlanAllPlansCheckboxClass).toContain("focus-visible:ring-2");
    expect(removeFlightPlanAllPlansLabelClass).toContain("text-sm");
    expect(removeFlightPlanAllPlansLabelClass).toContain("leading-[22px]");
  });

  it("replaces the muted 12 px empty line with a white bordered 16 px card", () => {
    expect(removeFlightPlanEmptyCardClass).toContain("rounded-card");
    expect(removeFlightPlanEmptyCardClass).toContain("border-shell-border");
    expect(removeFlightPlanEmptyCardClass).toContain("bg-white");
    expect(removeFlightPlanEmptyCardClass).toContain("p-3");
    expect(removeFlightPlanEmptyCardClass).toContain("text-sm");
    expect(removeFlightPlanEmptyCardClass).toContain("leading-[22px]");
    expect(removeFlightPlanEmptyCardClass).not.toContain("text-[12px]");
    expect(removeFlightPlanEmptyCardClass).not.toContain("text-gray-400");
    expect(removeFlightPlanEmptyIconClass).toContain("size-5");
  });

  it("keeps loading visually distinct from the empty card", () => {
    expect(removeFlightPlanLoadingClass).toContain("flex");
    expect(removeFlightPlanLoadingClass).not.toContain("rounded-card");
    expect(removeFlightPlanListClass).toContain("flight-plan-list");
    expect(removeFlightPlanListClass).toContain("bg-shell-ribbon");
  });
});

describe("remove flight-plan list states", () => {
  it("shows only loading while plans are still fetching", () => {
    expect(
      resolveRemoveFlightPlanListView({ loading: true, allPlans: [] })
    ).toBe("loading");
    expect(
      resolveRemoveFlightPlanListView({ loading: true, allPlans: undefined })
    ).toBe("loading");
  });

  it("shows the empty card only when loading finished with no visible plans", () => {
    expect(
      resolveRemoveFlightPlanListView({ loading: false, allPlans: [] })
    ).toBe("empty");
    expect(
      resolveRemoveFlightPlanListView({ loading: false, allPlans: undefined })
    ).toBe("empty");
  });

  it("shows the plan list when loading finished with visible plans", () => {
    expect(
      resolveRemoveFlightPlanListView({
        loading: false,
        allPlans: [plan(1, "pre-prepared")],
      })
    ).toBe("list");
  });
});

describe("Alle vluchtplannen visibility", () => {
  const plans = [
    plan(1, "pre-prepared"),
    plan(2, "in-progress"),
    plan(3, "finished"),
    plan(4, "prepared"),
  ];

  it("hides finished and in-progress plans unless the toggle is on", () => {
    expect(
      visibleRemovePlans({ plans, showAllPlans: false })?.map((item) => item.id)
    ).toEqual([1, 4]);
    expect(
      visibleRemovePlans({ plans, showAllPlans: true })?.map((item) => item.id)
    ).toEqual([1, 2, 3, 4]);
  });
});
