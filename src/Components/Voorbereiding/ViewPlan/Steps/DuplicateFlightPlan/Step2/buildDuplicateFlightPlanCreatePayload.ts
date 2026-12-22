import { assembleFlightPlanCreateAttributes } from "Components/HomePage/hooks/flightPlan/assembleFlightPlanCreateAttributes";
import type { FlightPlanFormFieldValues } from "hooks/zustand/shared/flightPlanFormFields";

export function buildDuplicateFlightPlanCreatePayload(input: {
  store: FlightPlanFormFieldValues & { vluchtnummer?: string };
  points: number[];
  basemap: string;
  layers: string[] | string;
  userId: number | undefined;
  regioId: string;
}) {
  return assembleFlightPlanCreateAttributes({
    store: input.store,
    points: input.points,
    basemap: input.basemap,
    layers: input.layers,
    userId: input.userId,
    regioId: input.regioId,
  });
}
