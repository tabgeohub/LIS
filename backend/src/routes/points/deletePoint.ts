import { Request, Response } from "express";
import {
  entityExists,
  parseRouteEntityId,
  runInTransaction,
  sendDeleteError,
} from "../../helpers/entities/entityDeleteHelpers";
import {
  ResultsExistError,
  sendResultsExist,
} from "../../helpers/entities/refuseDeleteWithResults";
import { selectPointOmschrijving } from "../../helpers/repositories/pointsRepo";
import { pool } from "../../db";
import { deletePointInTransaction } from "./deletePointHelpers";
import { authorizeEntityRegion } from "../flightPlans/entityRegionAccess";

export async function deletePoint(req: Request, res: Response): Promise<void> {
  const pointId = parseRouteEntityId(req.params.id, "point");

  if (pointId == null) {
    res.status(400).json({ message: "Missing point id" });
    return;
  }

  try {
    if (!(await authorizeEntityRegion(req, res, "points", pointId))) return;
    if (!(await entityExists("points", pointId))) {
      res.status(404).json({ message: "Point not found" });
      return;
    }

    const result = await runInTransaction((client) =>
      deletePointInTransaction(client, pointId)
    );

    res.status(200).json({
      message: "Point deleted successfully",
      ...result,
    });
  } catch (err) {
    if (err instanceof ResultsExistError) {
      const name = await selectPointOmschrijving(pool, pointId).catch(() => null);
      await sendResultsExist(req, res, { label: name ?? "Dit punt", error: err });
      return;
    }
    sendDeleteError({ res, entityLabel: "point", err });
  }
}
