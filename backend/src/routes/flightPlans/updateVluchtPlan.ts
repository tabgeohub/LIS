import { Request, Response } from "express";
import { pool } from "../../db";
import { updateFlightPlanReturning } from "../../helpers/repositories/flightPlansRepo";
import { runReturningUpdateById } from "../../helpers/http/runReturningUpdate";
import { authorizeFlightPlan } from "./planAccess";
import { refuseStatusInPlanWrite, type StatusRefusal } from "../../helpers/flight-plans/statusRules";

export async function updateVluchtPlan(
  req: Request,
  res: Response
): Promise<void> {
  const { id } = req.body;
  if (!(await authorizeFlightPlan(req, res, id))) return;

  // Lock the plan so a completion cannot land between the check and the write.
  const client = await pool.connect();
  let refusal: StatusRefusal | null = null;
  let result: Awaited<ReturnType<typeof updateFlightPlanReturning>> | undefined;
  let failure: unknown;
  try {
    await client.query("BEGIN");
    const plan = (await client.query("SELECT status FROM lis.flightPlans WHERE id = $1 FOR UPDATE", [id])).rows[0];
    refusal = plan ? refuseStatusInPlanWrite(plan.status, req.body.status) : null;
    if (!refusal) result = await updateFlightPlanReturning(client, req.body, id);
    await client.query("COMMIT");
  } catch (err) {
    failure = err;
    await client.query("ROLLBACK").catch(() => {});
  } finally {
    client.release();
  }
  if (refusal) { res.status(409).json(refusal); return; }

  // Reply only after the commit.
  await runReturningUpdateById({
    res,
    id,
    runQuery: async () => {
      if (failure || !result) throw failure;
      return result;
    },
    config: {
      notFoundMessage: "Vluchtplan niet gevonden",
      successMessage: "Vluchtplan succesvol bijgewerkt",
      logLabel: "Error:",
      errorMessage: "Bijwerken van het vluchtplan mislukt. Error:",
    },
  });
}
