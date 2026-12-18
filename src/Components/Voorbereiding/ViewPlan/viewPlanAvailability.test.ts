import { describe, expect, it } from "vitest";
import { viewPlanAvailability, viewPlanStatusLabel } from "./viewPlanAvailability";
import type { FlightPlanType } from "Types";

describe("view plan availability", () => {
  it("keeps preparation actions available", () => {
    expect(viewPlanAvailability({ status: "pre-prepared" })).toMatchObject({ canOpen: true, canDuplicate: true });
    expect(viewPlanAvailability({ status: "prepared" })).toMatchObject({ canOpen: true, canDuplicate: false });
  });

  it.each(["in-progress", "finished", "canceled"] as const)("explains blocked %s plans", (status) => {
    const result = viewPlanAvailability({ status });
    expect(result.canOpen).toBe(false);
    expect(result.canDuplicate).toBe(false);
    expect(result.reason).toBeTruthy();
    expect(viewPlanStatusLabel(status)).toBeTruthy();
  });

  it("requires selection", () => {
    expect(viewPlanAvailability(null).canOpen).toBe(false);
  });
});
