import { describe, expect, it } from "vitest";
import { hasViewPlanChanges } from "./viewPlanChanges";
import type { FlightPlanType } from "Types";

const plan = {
  id: 1, omschrijving: "Test", waarnemer: "Observer", piloot: "Pilot",
  datum: "2026-12-09T00:00:00", vliegduur: "0:00", luchtvaartuig: "A",
  passagiers: 2, hoofdthema: "", aanvullende: "", points: [{ id: 3 }], geometries: [],
} as unknown as FlightPlanType;
const fields = {
  omschrijving: "Test", waarnemer: "Observer", piloot: "Pilot", datum: "2026-12-09",
  geplandeVliegduur: "0:00", typeLuchtvaartuig: "A", aantalPassagiers: 2,
  doelEnHoofdthema: "", aanvullendeInfo: "",
};

describe("view plan changes", () => {
  it("ignores date formatting and item order", () => {
    expect(hasViewPlanChanges({ plan, fields, points: plan.points, geometries: [] })).toBe(false);
  });
  it("detects form and membership changes", () => {
    expect(hasViewPlanChanges({ plan, fields: { ...fields, omschrijving: "Updated" }, points: plan.points, geometries: [] })).toBe(true);
    expect(hasViewPlanChanges({ plan, fields, points: [], geometries: [] })).toBe(true);
  });
});
