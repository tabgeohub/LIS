import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { viewPlanAvailability, viewPlanStatusLabel } from "Components/Voorbereiding/ViewPlan/viewPlanAvailability";
import { visibleRemovePlans } from "Components/Voorbereiding/RemoveFlightPlan/removeFlightPlanFilterEffects";
import type { FlightPlanType } from "Types";

describe("closing a flight without inspection", () => {
  it("sends the closed status, never finished", () => {
    const modal = readFileSync(path.join(__dirname, "ConfirmModal.tsx"), "utf8");
    expect(modal).toContain('status: "didnt-happen"');
    expect(modal).not.toContain('status: "finished"');
    expect(modal).toContain("onError");
  });

  it("shows a closed flight as not inspected and not openable", () => {
    expect(viewPlanStatusLabel("didnt-happen")).toBe("Afgesloten zonder inspectie");
    expect(viewPlanAvailability({ status: "didnt-happen" }).canOpen).toBe(false);
  });

  it("leaves closed flights out of the default delete list", () => {
    const plans = [{ id: 1, status: "didnt-happen" }, { id: 2, status: "prepared" }] as FlightPlanType[];
    expect(visibleRemovePlans({ plans, showAllPlans: false })?.map((plan) => plan.id)).toEqual([2]);
  });
});
