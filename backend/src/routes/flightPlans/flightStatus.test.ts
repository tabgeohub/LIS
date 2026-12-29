import assert from "node:assert/strict";
import { pool } from "../../db";
import { updateFlightPlanStatus } from "./updateFlightPlanStatus";
import { updateVluchtPlan } from "./updateVluchtPlan";
import { createFlightPlan } from "./createFlightPlan";
import { validateFinishedPlan } from "../../helpers/validators/finishedPlan";
import { validateFinishedPlanSubmitInput } from "../finished_plans/iosFinishedPlanOperations";

type Plan = { status: string; results: number };

function database(plan: Plan, writes: string[]) {
  return async (sql: string, params: any[] = []) => {
    const text = sql.replace(/\s+/g, " ").trim();
    const done = (rows: unknown[]) => ({ rows, rowCount: rows.length });
    if (/^(BEGIN|COMMIT|ROLLBACK)/.test(text)) return done([]);
    if (/^SELECT .*FROM lis\.finished_plans/i.test(text)) return done(plan.results ? [{ "?column?": 1 }] : []);
    if (/^SELECT .*FROM lis\.flightplans/i.test(text)) return done([{ id: 1, regio_id: "RWS A", status: plan.status }]);
    if (/^UPDATE lis\.flightplans SET status/i.test(text)) { writes.push(text); plan.status = params[0]; return done([plan]); }
    if (/^UPDATE lis\.flightplans SET vluchtnummer/i.test(text)) { writes.push(text); plan.status = params[params.length - 2]; return done([plan]); }
    if (/^INSERT INTO lis\.flightplans/i.test(text)) { writes.push(text); return done([{ id: 2 }]); }
    throw new Error(`Unexpected statement: ${text}`);
  };
}

const token = `e30.${Buffer.from(JSON.stringify({ realm_access: { roles: ["RWS A"] } })).toString("base64url")}.s`;
async function call(handler: (req: any, res: any) => Promise<void>, body: Record<string, unknown>, plan: Plan) {
  const writes: string[] = [];
  const query = database(plan, writes);
  (pool as any).query = query;
  (pool as any).connect = async () => ({ query, release() {} });
  const res = { statusCode: 200, body: undefined as any, status(code: number) { this.statusCode = code; return this; }, json(value: unknown) { this.body = value; return this; } };
  await handler({ body, session: { auth: { tokenSet: { access_token: token }, userInfo: { sub: "u" } } } }, res);
  return { res, writes };
}

const setStatus = (status: string, plan: Plan) => call(updateFlightPlanStatus, { id: 1, status }, plan);
const editPlan = (status: string | undefined, plan: Plan) => call(updateVluchtPlan, { id: 1, vluchtnummer: "V-1", points: [1], status }, plan);
const newPlan = (status: string) => call(createFlightPlan, { regio_id: "RWS A", vluchtnummer: "V-2", waarnemer: "w", datum: "2026-01-01", user_id: 1, points: [1], status }, { status: "", results: 0 });

async function refused(run: Promise<{ res: { statusCode: number; body: any }; writes: string[] }>, code: string, status = 409) {
  const { res, writes } = await run;
  assert.equal(res.statusCode, status);
  assert.equal(res.body.code, code);
  assert.deepEqual(writes, []);
}

const tests: Record<string, () => Promise<void>> = {
  async "a status change cannot set finished"() {
    await refused(setStatus("finished", { status: "prepared", results: 0 }), "STATUS_REQUIRES_RESULTS");
  },
  async "a status change cannot move a finished flight"() {
    await refused(setStatus("prepared", { status: "finished", results: 1 }), "PLAN_ALREADY_FINISHED");
  },
  async "a flight without results can be closed"() {
    const plan = { status: "prepared", results: 0 };
    const { res } = await setStatus("didnt-happen", plan);
    assert.equal(res.statusCode, 200);
    assert.equal(plan.status, "didnt-happen");
  },
  async "a flight with results cannot be closed"() {
    await refused(setStatus("didnt-happen", { status: "prepared", results: 1 }), "RESULTS_EXIST");
  },
  async "release and preparation still work"() {
    for (const next of ["prepared", "pre-prepared", "in-progress"]) {
      assert.equal((await setStatus(next, { status: "pre-prepared", results: 0 })).res.statusCode, 200);
    }
  },
  async "an unknown status is refused"() {
    await refused(setStatus("done", { status: "prepared", results: 0 }), "INVALID_STATUS_REQUEST", 400);
  },
  async "a plan edit cannot set finished or closed"() {
    await refused(editPlan("finished", { status: "prepared", results: 0 }), "STATUS_REQUIRES_RESULTS");
    await refused(editPlan("didnt-happen", { status: "prepared", results: 0 }), "STATUS_CHANGE_NOT_ALLOWED");
  },
  async "a stale plan edit cannot reopen a finished flight"() {
    await refused(editPlan("prepared", { status: "finished", results: 1 }), "PLAN_ALREADY_FINISHED");
    await refused(editPlan(undefined, { status: "finished", results: 1 }), "PLAN_ALREADY_FINISHED");
  },
  async "a finished flight can still be edited with its own status"() {
    assert.equal((await editPlan("finished", { status: "finished", results: 1 })).res.statusCode, 200);
  },
  async "a new plan cannot start as finished or closed"() {
    await refused(newPlan("finished"), "STATUS_REQUIRES_RESULTS");
    await refused(newPlan("didnt-happen"), "STATUS_CHANGE_NOT_ALLOWED");
    assert.equal((await newPlan("pre-prepared")).res.statusCode, 201);
  },
  async "a completion without points is rejected by both writers"() {
    assert.equal(validateFinishedPlan({ plan: { id: 1, points: [] } }).ok, false);
    assert.equal(validateFinishedPlanSubmitInput({ operation_key: "11111111-1111-4111-8111-111111111111", package_hash: "a".repeat(64), package_payload: {}, plan: { id: 1, points: [] } }), null);
  },
};

async function main() {
  const { query, connect } = pool;
  let failed = 0;
  try {
    for (const [name, test] of Object.entries(tests)) {
      try { await test(); console.log(`ok - ${name}`); }
      catch (error) { failed += 1; console.error(`not ok - ${name}: ${(error as Error).message.split("\n")[0]}`); }
    }
  } finally {
    pool.query = query;
    pool.connect = connect;
    await pool.end();
  }
  if (failed) process.exitCode = 1;
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
