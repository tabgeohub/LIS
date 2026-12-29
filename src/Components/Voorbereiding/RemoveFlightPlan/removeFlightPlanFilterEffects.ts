/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { FlightPlanType } from "Types";

export function useRemoveFlightPlanFilterEffects(input: {
  plans: FlightPlanType[];
  filterTerm: string;
  setFilteredPlans: (plans: FlightPlanType[]) => void;
  setFilterTerm: (term: string) => void;
  filterPlans: (args: {
    setFilteredPlans: (plans: FlightPlanType[]) => void;
    plans: FlightPlanType[];
    filterText: string;
  }) => void;
}) {
  const { plans, filterTerm, setFilteredPlans, setFilterTerm, filterPlans } =
    input;

  useEffect(() => {
    if (!plans) return;
    setFilteredPlans(
      plans.filter((plan: FlightPlanType) =>
        plan.vluchtnummer.toLowerCase().includes(filterTerm.toLowerCase())
      )
    );
  }, [plans]);

  useEffect(() => {
    if (!plans) return;
    filterPlans({ setFilteredPlans, plans, filterText: filterTerm });
  }, [filterTerm]);

  useEffect(() => {
    setFilterTerm("");
  }, []);
}

export function visibleRemovePlans(input: {
  plans: FlightPlanType[] | undefined;
  showAllPlans: boolean;
}) {
  if (input.showAllPlans) return input.plans;
  return input.plans?.filter(
    (plan) => !["finished", "didnt-happen", "in-progress"].includes(plan.status)
  );
}
