import { useEffect, useMemo, useState } from "react";
import { useDeleteFlightPlan } from "Components/Voorbereiding/RemoveFlightPlan/useDeleteFlightPlan";
import { useFilterPlans } from "hooks/filters/useFilterPlans";
import {
  useRemoveFlightPlanFilterEffects,
  visibleRemovePlans,
} from "./removeFlightPlanFilterEffects";
import { useRemoveFlightPlanQuery } from "./useRemoveFlightPlanQuery";

export function useRemoveFlightPlanModel() {
  const store = useDeleteFlightPlan();
  const [showAllPlans, setShowAllPlans] = useState(false);
  const filterPlans = useFilterPlans();
  const { plans, loading, refetch } = useRemoveFlightPlanQuery();

  useRemoveFlightPlanFilterEffects({
    plans,
    filterTerm: store.filterTerm,
    setFilteredPlans: store.setFilteredPlans,
    setFilterTerm: store.setFilterTerm,
    filterPlans,
  });

  const allPlans = useMemo(
    () => visibleRemovePlans({ plans: store.filteredPlans, showAllPlans }),
    [store.filteredPlans, showAllPlans]
  );

  useEffect(() => {
    if (!loading && store.selectedPlan && !allPlans?.some((plan) => plan.id === store.selectedPlan?.id)) {
      store.setSelectedPlan(null);
      store.setOpenDeleteModal(false);
    }
  }, [allPlans, loading, store.selectedPlan, store.setSelectedPlan, store.setOpenDeleteModal]);

  return {
    setFilterTerm: store.setFilterTerm,
    openFilter: store.openFilter,
    setOpenFilter: store.setOpenFilter,
    showAllPlans,
    setShowAllPlans,
    plans,
    loading,
    allPlans,
    refetch,
  };
}
