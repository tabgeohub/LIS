import type { PoolClient } from "pg";
import { removePointIdsFromFlightPlans } from "../../helpers/entities/entityDeleteHelpers";
import { assertNoResultsForPoints } from "../../helpers/entities/refuseDeleteWithResults";
import { deleteAttachmentsByPointId } from "../../helpers/repositories/attachmentsRepo";
import { deletePointById } from "../../helpers/repositories/pointsRepo";

export async function deletePointInTransaction(
  client: PoolClient,
  pointId: number
) {
  await assertNoResultsForPoints(client, [pointId]);

  const attachmentsDeleteResult = await deleteAttachmentsByPointId(
    client,
    pointId
  );

  const updatedFlightPlans = await removePointIdsFromFlightPlans(client, [
    pointId,
  ]);

  const deleteResult = await deletePointById(client, pointId);

  return {
    deletedPoint: deleteResult.rows[0],
    deletedAttachments: attachmentsDeleteResult.rowCount || 0,
    deletedFinishedPlans: 0,
    updatedFlightPlans,
  };
}
