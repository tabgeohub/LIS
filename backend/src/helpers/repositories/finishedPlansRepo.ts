import type { Queryable } from "./queryable";

const SELECT_ATTACHMENTS_ID_SQL = `
  SELECT attachments_id
  FROM lis.finished_plans
  WHERE plan_id = $1 AND point_id = $2
`;

export async function selectAttachmentsIdForPlanPoint(
  db: Queryable,
  input: { planId: number; pointId: number }
) {
  return db.query<{ attachments_id: number[] | null }>(
    `${SELECT_ATTACHMENTS_ID_SQL} LIMIT 1;`,
    [input.planId, input.pointId]
  );
}

export async function lockAttachmentsIdForPlanPoint(
  db: Queryable,
  input: { planId: number; pointId: number }
) {
  return db.query<{ attachments_id: number[] | null }>(
    `${SELECT_ATTACHMENTS_ID_SQL} FOR UPDATE`,
    [input.planId, input.pointId]
  );
}

export async function updateAttachmentsIdForPlanPoint(
  db: Queryable,
  input: { planId: number; pointId: number; attachmentIds: number[] }
) {
  return db.query(
    `
      UPDATE lis.finished_plans SET attachments_id = $1
      WHERE point_id = $2 AND plan_id = $3
      RETURNING *;
    `,
    [input.attachmentIds, input.pointId, input.planId]
  );
}

export async function selectAttachmentsIdsByPlanId(
  db: Queryable,
  planId: string | number
) {
  return db.query(
    `SELECT attachments_id FROM lis.finished_plans WHERE plan_id = $1`,
    [planId]
  );
}

export async function deleteFinishedPlansByPlanId(
  db: Queryable,
  planId: string | number
) {
  return db.query(`DELETE FROM lis.finished_plans WHERE plan_id = $1`, [
    planId,
  ]);
}

export async function deleteFinishedPlanByPlanAndPoint(
  db: Queryable,
  input: { planId: number; pointId: number }
) {
  return db.query(
    `DELETE FROM lis.finished_plans WHERE plan_id = $1 AND point_id = $2`,
    [input.planId, input.pointId]
  );
}

/** Flights with results for these points. Plan fields are null if the plan is gone. */
export async function selectFlightsWithResultsByPointIds(
  db: Queryable,
  pointIds: number[]
) {
  return db.query<{
    plan_id: number;
    vluchtnummer: string | null;
    regio_id: string | null;
  }>(
    `SELECT DISTINCT f.plan_id, fp.vluchtnummer, fp.regio_id
       FROM lis.finished_plans f
       LEFT JOIN lis.flightplans fp ON fp.id = f.plan_id
      WHERE f.point_id = ANY($1::int[])
      ORDER BY f.plan_id`,
    [pointIds]
  );
}

export async function selectMaxPointOrderForPlan(
  db: Queryable,
  planId: number
) {
  return db.query(
    `SELECT MAX(point_order) AS max_order FROM lis.finished_plans WHERE plan_id = $1`,
    [planId]
  );
}

export async function insertFinishedPlanRow(
  db: Queryable,
  values: unknown[],
  options: { includeFinishedAt?: boolean } = {}
) {
  if (options.includeFinishedAt === false) {
    return db.query(
      `INSERT INTO lis.finished_plans (point_id, plan_id, point_order, attachments_id, pointComment, status, spoed, emailadres)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      values.slice(0, 8)
    );
  }
  return db.query(
    `INSERT INTO lis.finished_plans (point_id, plan_id, point_order, attachments_id, pointComment, status, spoed, emailadres, finished_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    values
  );
}

/** Reads catalog metadata only; it does not alter the deployed schema. */
export async function hasFinishedAtColumn(db: Queryable): Promise<boolean> {
  const result = await db.query<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT 1
       FROM information_schema.columns
       WHERE table_schema = 'lis'
         AND table_name = 'finished_plans'
         AND column_name = 'finished_at'
     ) AS exists`
  );
  return result.rows[0]?.exists === true;
}
