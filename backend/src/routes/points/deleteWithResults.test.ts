import assert from "node:assert/strict";
import { pool } from "../../db";
import { deletePoint } from "./deletePoint";
import { deleteGeometry } from "../geometries/deleteGeometry";

type Point = { id: number; omschrijving: string; regio_id: string; geometry_id: number | null };
type Plan = { id: number; vluchtnummer: string; regio_id: string; points: number[] };
type Result = { plan_id: number; point_id: number };
type State = { points: Point[]; plans: Plan[]; results: Result[]; attachments: number[]; geometries: { id: number; regio_id: string }[] };

function seed(): State {
  return {
    points: [
      { id: 1, omschrijving: "Brug", regio_id: "RWS A", geometry_id: null },
      { id: 2, omschrijving: "Leeg punt", regio_id: "RWS A", geometry_id: null },
      { id: 3, omschrijving: "Hoek 1", regio_id: "RWS A", geometry_id: 10 },
      { id: 4, omschrijving: "Hoek 2", regio_id: "RWS A", geometry_id: 10 },
      { id: 5, omschrijving: "Hoek leeg", regio_id: "RWS A", geometry_id: 11 },
    ],
    plans: [
      { id: 100, vluchtnummer: "V-100", regio_id: "RWS A", points: [1, 3, 4] },
      { id: 101, vluchtnummer: "V-101", regio_id: "RWS A", points: [1] },
      { id: 102, vluchtnummer: "V-102", regio_id: "RWS B", points: [1] },
      { id: 103, vluchtnummer: "V-103", regio_id: "RWS A", points: [2, 5] },
    ],
    results: [
      { plan_id: 100, point_id: 1 },
      { plan_id: 101, point_id: 1 },
      { plan_id: 102, point_id: 1 },
      { plan_id: 100, point_id: 4 },
    ],
    attachments: [1, 1, 4],
    geometries: [{ id: 10, regio_id: "RWS A" }, { id: 11, regio_id: "RWS A" }],
  };
}

/** Applies the statements used by both delete routes to in-memory rows. */
function database(state: State, statements: string[]) {
  let saved = structuredClone(state);
  const restore = () => Object.assign(state, structuredClone(saved));
  const done = (rows: unknown[]) => ({ rows, rowCount: rows.length });
  function remove<K extends keyof State>(key: K, match: (row: State[K][number]) => boolean) {
    const rows = state[key] as State[K][number][];
    const gone = rows.filter(match);
    (state as Record<K, unknown>)[key] = rows.filter((row) => !match(row));
    return done(gone);
  }
  return async (sql: string, params: any[] = []) => {
    const text = sql.replace(/\s+/g, " ").trim();
    statements.push(text);
    const ids: number[] = Array.isArray(params[0]) ? params[0] : [Number(params[0])];
    const has = (id: number) => ids.includes(id);
    if (text === "BEGIN") { saved = structuredClone(state); return done([]); }
    if (text === "COMMIT") return done([]);
    if (text === "ROLLBACK") { restore(); return done([]); }
    if (/^DELETE FROM lis\.attachments/.test(text)) return remove("attachments", has);
    if (/^DELETE FROM lis\.finished_plans/.test(text)) return remove("results", (row) => has(row.point_id));
    if (/^DELETE FROM lis\.points WHERE geometry_id/.test(text)) return remove("points", (row) => row.geometry_id === ids[0]);
    if (/^DELETE FROM lis\.points/.test(text)) return remove("points", (row) => has(row.id));
    if (/^DELETE FROM lis\.geometries/.test(text)) return remove("geometries", (row) => has(row.id));
    if (/^UPDATE lis\.flightplans SET points/.test(text)) {
      state.plans.find((plan) => plan.id === params[1])!.points = params[0];
      return done([]);
    }
    if (/FROM lis\.finished_plans/.test(text)) {
      const planIds = [...new Set(state.results.filter((row) => has(row.point_id)).map((row) => row.plan_id))];
      return done(planIds.map((plan_id) => {
        const plan = state.plans.find((row) => row.id === plan_id);
        return { plan_id, vluchtnummer: plan?.vluchtnummer ?? null, regio_id: plan?.regio_id ?? null };
      }));
    }
    if (/FROM lis\.flightplans WHERE points &&/.test(text)) return done(state.plans.filter((plan) => plan.points.some(has)));
    if (/FROM lis\.points WHERE geometry_id/.test(text)) return done(state.points.filter((row) => row.geometry_id === ids[0]));
    if (/FROM lis\.points/.test(text)) return done(state.points.filter((row) => has(row.id)));
    if (/FROM lis\.geometries/.test(text)) return done(state.geometries.filter((row) => has(row.id)));
    throw new Error(`Unexpected statement: ${text}`);
  };
}

function request(id: number, roles = ["RWS A"]) {
  const token = `e30.${Buffer.from(JSON.stringify({ realm_access: { roles } })).toString("base64url")}.signature`;
  return { params: { id: String(id) }, session: { auth: { tokenSet: { access_token: token }, userInfo: { sub: "user" } } } } as any;
}
function response() {
  return { statusCode: 200, body: undefined as any, status(code: number) { this.statusCode = code; return this; }, json(value: unknown) { this.body = value; return this; } };
}
async function run(handler: typeof deletePoint, id: number, state: State, roles?: string[]) {
  const statements: string[] = [];
  const query = database(state, statements);
  (pool as any).query = query;
  (pool as any).connect = async () => ({ query, release() {} });
  const res = response();
  await handler(request(id, roles), res as any);
  return { res, statements };
}

const tests: Record<string, () => Promise<void>> = {
  async "keeps every result when a point with results is deleted"() {
    const state = seed();
    const { res } = await run(deletePoint, 1, state);
    assert.deepEqual(state, seed());
    assert.equal(res.statusCode, 409);
    assert.equal(res.body.code, "RESULTS_EXIST");
  },
  async "names the point and only the flights in the user's region"() {
    const { res } = await run(deletePoint, 1, seed());
    assert.deepEqual(res.body.flights, [{ id: 100, vluchtnummer: "V-100" }, { id: 101, vluchtnummer: "V-101" }]);
    assert.equal(res.body.otherFlightCount, 1);
    assert.equal(res.body.message, "Brug kan niet worden verwijderd. Er zijn resultaten in V-100, V-101 en 1 andere vlucht.");
    assert.ok(!JSON.stringify(res.body).includes("V-102"));
  },
  async "names flights in every region for an administrator"() {
    const { res } = await run(deletePoint, 1, seed(), ["admin"]);
    assert.equal(res.body.flights.length, 3);
    assert.equal(res.body.otherFlightCount, 0);
  },
  async "refuses when results belong to a flight that no longer exists"() {
    const state = seed();
    state.plans = [];
    const { res } = await run(deletePoint, 1, state);
    assert.equal(res.statusCode, 409);
    assert.equal(res.body.message, "Brug kan niet worden verwijderd. Er zijn resultaten in 3 andere vluchten.");
    assert.equal(state.results.length, 4);
  },
  async "still deletes a point without results"() {
    const state = seed();
    const { res } = await run(deletePoint, 2, state);
    assert.equal(res.statusCode, 200);
    assert.ok(!state.points.some((point) => point.id === 2));
    assert.deepEqual(state.plans.find((plan) => plan.id === 103)!.points, [5]);
    assert.equal(state.results.length, 4);
  },
  async "keeps a geometry when one of its points has results"() {
    const state = seed();
    const { res } = await run(deleteGeometry, 10, state);
    assert.deepEqual(state, seed());
    assert.equal(res.statusCode, 409);
    assert.equal(res.body.message, "Deze geometrie kan niet worden verwijderd. Er zijn resultaten in V-100.");
  },
  async "still deletes a geometry without results"() {
    const state = seed();
    const { res } = await run(deleteGeometry, 11, state);
    assert.equal(res.statusCode, 200);
    assert.ok(!state.geometries.some((geometry) => geometry.id === 11));
    assert.ok(!state.points.some((point) => point.id === 5));
    assert.equal(state.results.length, 4);
  },
  // Submission locks the plan and then its points. The same order here makes a
  // delete wait for a running submit instead of deadlocking or missing results.
  async "locks plans, then points, before looking for results"() {
    for (const [handler, id] of [[deletePoint, 2], [deleteGeometry, 11]] as const) {
      const { statements } = await run(handler, id, seed());
      const plans = statements.findIndex((sql) => /lis\.flightplans.*FOR UPDATE/.test(sql));
      const points = statements.findIndex((sql) => /lis\.points.*FOR UPDATE/.test(sql));
      const results = statements.findIndex((sql) => /^SELECT.*lis\.finished_plans/.test(sql));
      const firstDelete = statements.findIndex((sql) => sql.startsWith("DELETE"));
      assert.ok(plans >= 0 && plans < points && points < results && results < firstDelete, statements.join("\n"));
    }
  },
};

async function main() {
  const { query, connect } = pool;
  let failed = 0;
  try {
    for (const [name, test] of Object.entries(tests)) {
      try { await test(); console.log(`ok - ${name}`); }
      catch (error) { failed += 1; console.error(`not ok - ${name}\n  ${(error as Error).message.split("\n").slice(0, 6).join("\n  ")}`); }
    }
  } finally {
    pool.query = query;
    pool.connect = connect;
    await pool.end();
  }
  if (failed) process.exitCode = 1;
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
