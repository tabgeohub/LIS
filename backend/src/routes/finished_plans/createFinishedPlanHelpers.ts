import type { Response } from "express";
import type { PoolClient } from "pg";
import { pool } from "../../db";
import {
  FinishedAtStorageUnavailableError,
  PlanRegionMissingError,
  rollbackFinishedPlanTransaction,
  saveFinishedPlanInTransaction,
} from "../../helpers/finished-plans/createFinishedPlanDb";
import {
  finishedPlanFail,
  finishedPlanOk,
} from "../../helpers/validators/finishedPlan";
import type { IncomingPlan } from "../../helpers/validators/finishedPlan";

export async function connectFinishedPlanClient(
  res: Response
): Promise<PoolClient | null> {
  try {
    return await pool.connect();
  } catch (e) {
    finishedPlanFail({
      res,
      status: 500,
      code: "ERR_DB_CONNECT",
      message: "Failed to acquire DB connection.",
      details: String(e),
    });
    return null;
  }
}

function failFinishedPlanSave(res: Response, e: unknown): void {
  if (e instanceof FinishedAtStorageUnavailableError || e instanceof PlanRegionMissingError) {
    finishedPlanFail({
      res,
      status: 409,
      code: e.code,
      message: e.message,
    });
    return;
  }
  finishedPlanFail({
    res,
    status: 500,
    code: "ERR_DB_TRANSACTION",
    message: "Failed to save finished plan.",
    details: e instanceof Error ? e.message : String(e),
  });
}

export async function saveFinishedPlanWithClient(input: {
  client: PoolClient;
  res: Response;
  plan: IncomingPlan;
}): Promise<void> {
  const { client, res, plan } = input;
  try {
    await client.query("BEGIN");
    // Use the same existing flight-plan row lock as the iOS recovery writer.
    // It must happen before point/path/attachment writes so a legacy request
    // cannot append a second completion after recovery has committed.
    const row = (await client.query("SELECT status FROM lis.flightPlans WHERE id = $1 FOR UPDATE", [plan.id])).rows[0];
    if (!row || row.status === "finished") throw new Error("Flight plan is already finished");
    await saveFinishedPlanInTransaction(client, plan);
    await client.query("COMMIT");
    finishedPlanOk({
      res,
      data: {
        message: "Vluchtplan succesvol opgeslagen",
        planId: plan.id,
      },
    });
  } catch (e) {
    await rollbackFinishedPlanTransaction(client);
    failFinishedPlanSave(res, e);
  } finally {
    client.release();
  }
}
