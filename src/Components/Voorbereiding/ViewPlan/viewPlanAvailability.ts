import type { FlightPlanType } from "Types";

export function viewPlanAvailability(plan: Pick<FlightPlanType, "status"> | null) {
  if (!plan) return { canOpen: false, canDuplicate: false, reason: "Selecteer een vluchtplan." };
  const reasons: Record<string, string> = {
    "in-progress": "Dit vluchtplan is in uitvoering en kan niet worden geopend.",
    finished: "Dit vluchtplan is afgerond en kan niet worden geopend.",
    "didnt-happen": "Dit vluchtplan is afgesloten zonder inspectie en kan niet worden geopend.",
    canceled: "Dit vluchtplan is geannuleerd en kan niet worden geopend.",
  };
  return {
    canOpen: !reasons[plan.status],
    canDuplicate: plan.status === "pre-prepared",
    reason: reasons[plan.status] ?? "",
  };
}

export function viewPlanStatusLabel(status: FlightPlanType["status"]) {
  return ({
    "pre-prepared": "In voorbereiding",
    prepared: "Voorbereid",
    "in-progress": "In uitvoering",
    finished: "Afgerond",
    "didnt-happen": "Afgesloten zonder inspectie",
    deleted: "Verwijderd",
    canceled: "Geannuleerd",
  })[status] ?? status;
}
