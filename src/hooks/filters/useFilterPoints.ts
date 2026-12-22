import { usePointsFilterStore } from "hooks/filters/usePointsFilterStore";
import { usePointsStore } from "hooks/features";
import { EnrichedPointType } from "Types";
import { filterPointsByCriteria } from "./filterPointsByCriteria";

export function useFilterPoints() {
  const { activityFilter, periodFilter, dateFrom, dateTo, filterText } =
    usePointsFilterStore();

  const { points, dbPoints } = usePointsStore();

  function filterPoints(
    herhalen: boolean | null,
    setFilteredPoints: (value: EnrichedPointType[]) => void,
    sourcePoints?: EnrichedPointType[]
  ) {
    const source =
      sourcePoints ?? (dbPoints.length > 0 ? dbPoints : points);
    setFilteredPoints(
      filterPointsByCriteria(source, {
        herhalen,
        activityFilter,
        periodFilter,
        dateFrom,
        dateTo,
        filterText,
      })
    );
  }

  return filterPoints;
}
