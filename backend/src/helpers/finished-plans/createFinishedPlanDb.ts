import { PoolClient } from "pg";
import { type PointCoreColumn } from "../queries/points/pointFields";
import type { IncomingPlan } from "../validators/finishedPlan";
import {
  insertPointReturningId,
  pointExistsById,
  updatePointOmschrijvingStatus,
} from "../repositories/pointsRepo";
import {
  selectFlightPlanRegion,
  setFlightPlanStatusFinished,
  updateFlightPlanPoints,
} from "../repositories/flightPlansRepo";
import { insertFinishedPlanPath } from "../repositories/finishedPlansPathRepo";
import { insertAttachmentReturningId } from "../repositories/attachmentsRepo";
import {
  hasFinishedAtColumn,
  insertFinishedPlanRow,
  selectMaxPointOrderForPlan,
} from "../repositories/finishedPlansRepo";

type FinishedPlanPoint = IncomingPlan["points"][number];
type FinishedPlanAttachment = NonNullable<
  FinishedPlanPoint["attachments"]
>[number];

/** Point columns defaulted to null when the imported point omits them. */
const NEW_POINT_NULLABLE_FIELDS: PointCoreColumn[] = [
  "xcoordinaat_rd",
  "ycoordinaat_rd",
  "latitude",
  "longitude",
  "activiteit_id",
  "organisatie_id",
  "specifiek_letten_op",
];

function coalesceNull<T>(value: T | null | undefined): T | null {
  return value ?? null;
}

function coalesceZero(value: number | null | undefined): number {
  return value ?? 0;
}

/** Normalize Desktop Opslaan timestamp (epoch ms or ISO) for Postgres. */
function normalizeFinishedAt(value: unknown): Date | null {
  if (value == null) return null;
  if (typeof value === "number" && Number.isFinite(value)) {
    return new Date(value);
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

function buildNewPointOverrides(
  point: FinishedPlanPoint,
  userId: number | string,
  regionId: string | null
): Partial<Record<PointCoreColumn, unknown>> {
  const overrides: Partial<Record<PointCoreColumn, unknown>> = {
    user_id: userId,
    regio_id: regionId,
    vertrouwelijk: coalesceZero(point.vertrouwelijk),
    herhalen: coalesceZero(point.herhalen),
  };
  for (const field of NEW_POINT_NULLABLE_FIELDS) {
    overrides[field] = coalesceNull(
      (point as Record<string, unknown>)[field]
    );
  }
  return overrides;
}

function resolveAttachmentLocation(
  attachment: FinishedPlanAttachment,
  point: FinishedPlanPoint
): string | null {
  const fromAttachment = formatLatLongPair(attachment.lat, attachment.long);
  if (fromAttachment) return fromAttachment;
  return formatLatLongPair(point.latitude, point.longitude);
}

function formatLatLongPair(
  lat: number | null | undefined,
  long: number | null | undefined
): string | null {
  if (lat == null || long == null) return null;
  return `${lat},${long}`;
}

function insertedAttachmentId(ins: {
  rows?: Array<{ id?: number }>;
}): number | undefined {
  return ins.rows?.[0]?.id;
}

/**
 * Writes a finished plan (points, path, attachments, finished rows) within an
 * open transaction. State is held on the instance so step methods stay at
 * 0–1 parameters (keeps Sigrid unit-interfacing low).
 */
class FinishedPlanWriter {
  private readonly client: PoolClient;
  private readonly plan: IncomingPlan;
  private readonly realIdByPointId: Record<number, number> = {};
  private readonly attachmentIdsByPointId: Record<number, number[]> = {};
  private readonly allowMissingFinishedAt: boolean;
  private includeFinishedAt = true;
  private nextOrder = 0;
  private regionId: string | null = null;

  constructor(
    client: PoolClient,
    plan: IncomingPlan,
    options: { allowMissingFinishedAt?: boolean } = {}
  ) {
    this.client = client;
    this.plan = plan;
    this.allowMissingFinishedAt = options.allowMissingFinishedAt === true;
  }

  async save(): Promise<Record<number, number>> {
    // Read schema metadata before the first mutation. Never discard an
    // explicitly supplied timestamp merely because an older database lacks it.
    const hasFinishedAt = await hasFinishedAtColumn(this.client);
    const requiresFinishedAt = this.plan.points.some(
      (point) => point.finishedAt != null
    );
    if (!hasFinishedAt && requiresFinishedAt) {
      throw new FinishedAtStorageUnavailableError();
    }
    this.includeFinishedAt = hasFinishedAt;
    await this.readRegionForNewPoints();
    await this.upsertPoints();
    await this.markFlightPlanFinished();
    await this.insertPath();
    await this.insertAttachments();
    await this.insertFinishedRows();
    return { ...this.realIdByPointId };
  }

  /** New field points belong to the flight's region, whatever the client sent. */
  private async readRegionForNewPoints(): Promise<void> {
    if (!this.plan.points.some((point) => point.id < 0)) return;
    const result = await selectFlightPlanRegion(this.client, this.plan.id);
    const region = result.rows[0]?.regio_id;
    if (!region?.trim()) throw new PlanRegionMissingError();
    this.regionId = region;
  }

  private realIdOf(point: FinishedPlanPoint): number {
    return point.id < 0 ? this.realIdByPointId[point.id] : point.id;
  }

  private async upsertPoints(): Promise<void> {
    for (const point of this.plan.points) {
      if (point.id < 0) {
        this.realIdByPointId[point.id] = await this.insertNewPoint(point);
      } else {
        await this.updateExistingPoint(point);
      }
    }
  }

  private async insertNewPoint(point: FinishedPlanPoint): Promise<number> {
    const inserted = await insertPointReturningId(this.client, {
      source: point as unknown as Record<string, unknown>,
      extraColumns: ["created_at", "status", "soort"],
      extraValues: [new Date(), "bezocht", "adhoc"],
      overrides: buildNewPointOverrides(point, this.plan.user_id, this.regionId),
    });
    const newId = inserted.rows?.[0]?.id;
    if (!newId) {
      throw new Error("Insert point returned no id.");
    }
    return newId;
  }

  private async updateExistingPoint(point: FinishedPlanPoint): Promise<void> {
    const result = await updatePointOmschrijvingStatus(this.client, {
      id: point.id,
      omschrijving: point.omschrijving,
      status: "bezocht",
    });
    if (result.rowCount === 0) {
      throw new Error(`Point with id ${point.id} not found for update.`);
    }
  }

  private async markFlightPlanFinished(): Promise<void> {
    const realPointIds = this.plan.points.map((p) => this.realIdOf(p));
    const pointsRes = await updateFlightPlanPoints(this.client, {
      id: this.plan.id,
      points: realPointIds,
    });
    if (pointsRes.rowCount === 0) {
      throw new Error(
        `Flightplan ${this.plan.id} not found when updating points.`
      );
    }

    const statusRes = await setFlightPlanStatusFinished(
      this.client,
      this.plan.id
    );
    if (statusRes.rowCount === 0) {
      throw new Error(
        `Flightplan ${this.plan.id} not found when updating status.`
      );
    }
  }

  private async insertPath(): Promise<void> {
    await insertFinishedPlanPath(this.client, {
      path: JSON.stringify(this.plan.pathData),
      planId: this.plan.id,
      flightTime: JSON.stringify(this.plan.flightTime) ?? null,
    });
  }

  private async insertAttachments(): Promise<void> {
    for (const point of this.plan.points) {
      const realPointId = this.realIdOf(point);
      this.attachmentIdsByPointId[realPointId] = [];
      const attachments = point.attachments;
      if (!Array.isArray(attachments) || attachments.length === 0) {
        continue;
      }
      for (const attachment of attachments) {
        await this.insertOneAttachment(point, attachment);
      }
    }
  }

  private async insertOneAttachment(
    point: FinishedPlanPoint,
    attachment: FinishedPlanAttachment
  ): Promise<void> {
    const realPointId = this.realIdOf(point);
    const attId = await this.insertAttachmentRow({
      realPointId,
      point,
      attachment,
    });
    if (attId) {
      this.attachmentIdsByPointId[realPointId].push(attId);
    }
  }

  private attachmentInsertValues(input: {
    realPointId: number;
    point: FinishedPlanPoint;
    attachment: FinishedPlanAttachment;
  }) {
    const { realPointId, point, attachment } = input;
    return {
      url: attachment.url,
      pointId: realPointId,
      attachmentId: attachment.objectId ?? null,
      taken_at: attachment.taken_at ?? null,
      location: resolveAttachmentLocation(attachment, point),
    };
  }

  private async insertAttachmentRow(input: {
    realPointId: number;
    point: FinishedPlanPoint;
    attachment: FinishedPlanAttachment;
  }): Promise<number | undefined> {
    const ins = await insertAttachmentReturningId(
      this.client,
      this.attachmentInsertValues(input)
    );
    return insertedAttachmentId(ins);
  }

  private async insertFinishedRows(): Promise<void> {
    const orderRow = await selectMaxPointOrderForPlan(this.client, this.plan.id);
    this.nextOrder = Number(orderRow.rows?.[0]?.max_order ?? 0);

    for (const point of this.plan.points) {
      await this.insertFinishedRow(point);
    }
  }

  private finishedRowParams(point: FinishedPlanPoint, realPointId: number) {
    return [
      realPointId,
      this.plan.id,
      this.resolveOrder(point),
      this.attachmentIdsByPointId[realPointId] ?? [],
      point.comment ?? "",
      "bezocht",
      coalesceNull(point.spoed),
      coalesceNull(point.sendToEmail),
      normalizeFinishedAt(point.finishedAt),
    ];
  }

  private async insertFinishedRow(point: FinishedPlanPoint): Promise<void> {
    const realPointId = this.realIdOf(point);
    await this.assertPointExists(realPointId);

    await insertFinishedPlanRow(
      this.client,
      this.finishedRowParams(point, realPointId),
      { includeFinishedAt: this.includeFinishedAt }
    );
  }

  private resolveOrder(point: FinishedPlanPoint): number {
    const provided = Number(point.order);
    if (point.order == null || Number.isNaN(provided)) {
      this.nextOrder += 1;
      return this.nextOrder;
    }
    return provided;
  }

  private async assertPointExists(pointId: number): Promise<void> {
    const exists = await pointExistsById(this.client, pointId);
    if (!exists) {
      throw new Error(`Parent point ${pointId} not found.`);
    }
  }
}

export async function saveFinishedPlanInTransaction(
  client: PoolClient,
  plan: IncomingPlan,
  options: { allowMissingFinishedAt?: boolean } = {}
): Promise<Record<number, number>> {
  return new FinishedPlanWriter(client, plan, options).save();
}

/** Raised before writes when new points would get no region. */
export class PlanRegionMissingError extends Error {
  readonly code = "PLAN_REGION_MISSING";
  constructor() {
    super("Deze vlucht heeft geen regio, dus nieuwe punten kunnen niet worden opgeslagen.");
    this.name = "PlanRegionMissingError";
  }
}

/** Raised before writes when a requested completion timestamp cannot persist. */
export class FinishedAtStorageUnavailableError extends Error {
  readonly code = "FINISHED_AT_STORAGE_UNAVAILABLE";
  constructor() {
    super("The database cannot store finished_at timestamps for this completion.");
    this.name = "FinishedAtStorageUnavailableError";
  }
}

export async function rollbackFinishedPlanTransaction(
  client: PoolClient
): Promise<void> {
  try {
    await client.query("ROLLBACK");
  } catch {
    // ignore rollback errors
  }
}
