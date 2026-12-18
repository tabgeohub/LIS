import { usePointsFilterStore } from "hooks/filters/usePointsFilterStore";
import { useGeometriesStore, Geometry } from "hooks/features";
import { filterGeometriesByCriteria } from "./geometryFilterPredicates";

export function useFilterGeometries() {
  const { activityFilter, filterText } = usePointsFilterStore();
  const { dbGeometries } = useGeometriesStore();

  return function filterGeometries(
    herhalen: boolean | null,
    setFilteredGeometries: (value: Geometry[]) => void
  ) {
    setFilteredGeometries(
      filterGeometriesByCriteria(dbGeometries, {
        herhalen,
        activityFilter,
        filterText,
      })
    );
  };
}
