import type { Request, Response } from "express";
import type { PoolClient } from "pg";
import { selectFlightsWithResultsByPointIds } from "../repositories/finishedPlansRepo";
import { lockFlightPlansByPointIds } from "../repositories/flightPlansRepo";
import { lockPointsByIds } from "../repositories/pointsRepo";
import {
  hasPlanRegionAccess,
  resolvePlanPrincipal,
} from "../../routes/flightPlans/planAccess";

type FlightWithResults = {
  plan_id: number;
  vluchtnummer: string | null;
  regio_id: string | null;
};

/** Raised before any delete when inspection results still refer to the points. */
export class ResultsExistError extends Error {
  constructor(readonly flights: FlightWithResults[]) {
    super("Inspection results exist for the selected points.");
    this.name = "ResultsExistError";
  }
}

/**
 * Lock plans before points, in the order used by a finished-flight submission.
 * A delete then waits for a running submission and sees its results.
 */
export async function assertNoResultsForPoints(
  client: PoolClient,
  pointIds: number[]
): Promise<void> {
  if (pointIds.length === 0) return;
  await lockFlightPlansByPointIds(client, pointIds);
  await lockPointsByIds(client, pointIds);
  const { rows } = await selectFlightsWithResultsByPointIds(client, pointIds);
  if (rows.length > 0) throw new ResultsExistError(rows);
}

function describeFlights(names: string[], otherCount: number): string {
  const others =
    otherCount === 0
      ? []
      : [`${otherCount} andere ${otherCount === 1 ? "vlucht" : "vluchten"}`];
  const parts = [...names, ...others];
  const last = parts.pop();
  return parts.length > 0 ? `${parts.join(", ")} en ${last}` : `${last}`;
}

/** Name only flights in the user's region. Count the others. */
export async function sendResultsExist(
  req: Request,
  res: Response,
  input: { label: string; error: ResultsExistError }
): Promise<void> {
  const principal = await resolvePlanPrincipal(req);
  const flights = input.error.flights
    .filter(
      (flight) =>
        flight.vluchtnummer != null &&
        principal != null &&
        hasPlanRegionAccess(principal, flight.regio_id)
    )
    .map((flight) => ({
      id: flight.plan_id,
      vluchtnummer: flight.vluchtnummer as string,
    }));
  const otherFlightCount = input.error.flights.length - flights.length;
  const where = describeFlights(
    flights.map((flight) => flight.vluchtnummer),
    otherFlightCount
  );

  res.status(409).json({
    code: "RESULTS_EXIST",
    message: `${input.label} kan niet worden verwijderd. Er zijn resultaten in ${where}.`,
    flights,
    otherFlightCount,
  });
}
