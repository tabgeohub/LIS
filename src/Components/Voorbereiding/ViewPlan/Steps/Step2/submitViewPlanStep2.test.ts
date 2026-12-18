import { describe, expect, it } from "vitest";
import { buildViewPlanUpdatePayload } from "./helpers/buildUpdatedPlanFromForm";
import type { FlightPlanType } from "Types";
import type { Geometry } from "hooks/features";

describe("view plan update payload", () => {
  it("includes all point and geometry vertex IDs once, regardless of the visible filter", () => {
    const plan = { id: 1, status: "pre-prepared" } as FlightPlanType;
    const form = {
      vluchtnummer: "V1", omschrijving: "Test", waarnemer: "A", piloot: "B",
      datum: "2026-12-09", geplandeVliegduur: "0:00", typeLuchtvaartuig: "A",
      aantalPassagiers: 0, doelEnHoofdthema: "", aanvullendeInfo: "",
    };
    const points = [{ id: 3 }, { id: 4 }] as FlightPlanType["points"];
    const geometries = [{ id: 8, points: [{ id: 4 }, { id: 5 }] }] as Geometry[];
    const payload = buildViewPlanUpdatePayload({
      selectedPlan: plan, form, pointsTable: points, geometriesTable: geometries, userId: 7,
    });
    expect(payload.points).toEqual([3, 4, 5]);
    expect(payload).toMatchObject({ id: 1, user_id: 7, status: "pre-prepared" });
  });
});
