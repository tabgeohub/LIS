/**
 * Only saving inspection results may set `finished`, and nothing that edits the
 * plan header may move a plan away from it. `didnt-happen` means the office closed a
 * flight that was not inspected.
 */
export type StatusRefusal = { code: string; message: string };

export const OFFICE_STATUSES = ["pre-prepared", "prepared", "in-progress", "didnt-happen"];

const REQUIRES_RESULTS: StatusRefusal = {
  code: "STATUS_REQUIRES_RESULTS",
  message: "Een vlucht wordt alleen 'uitgevoerd' door het opslaan van inspectieresultaten.",
};

export const ALREADY_FINISHED: StatusRefusal = {
  code: "PLAN_ALREADY_FINISHED",
  message: "Dit vluchtplan is al uitgevoerd. Ververs de pagina en probeer het opnieuw.",
};

const NOT_ALLOWED_HERE: StatusRefusal = {
  code: "STATUS_CHANGE_NOT_ALLOWED",
  message: "Sluit een vlucht af via 'Vluchtplanstatus aanpassen'.",
};

/** For the status action. */
export function refuseStatusChange(current: unknown, next: string): StatusRefusal | null {
  if (next === "finished") return REQUIRES_RESULTS;
  if (current === "finished") return ALREADY_FINISHED;
  return null;
}

/** For edits and creation, which may only keep a finished or didnt-happen status. */
export function refuseStatusInPlanWrite(current: unknown, next: unknown): StatusRefusal | null {
  if (next === current) return null;
  if (current === "finished") return ALREADY_FINISHED;
  if (next === "finished") return REQUIRES_RESULTS;
  if (next === "didnt-happen") return NOT_ALLOWED_HERE;
  return null;
}
