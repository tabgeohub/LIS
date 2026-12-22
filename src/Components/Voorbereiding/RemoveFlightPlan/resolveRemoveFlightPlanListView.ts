import { FlightPlanType } from "Types";

export type RemoveFlightPlanListView = "loading" | "empty" | "list";

export function resolveRemoveFlightPlanListView(input: {
  loading: boolean;
  allPlans: FlightPlanType[] | undefined;
}): RemoveFlightPlanListView {
  if (input.loading) return "loading";
  if (!input.allPlans || input.allPlans.length === 0) return "empty";
  return "list";
}
