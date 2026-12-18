import { useMemo, useState } from "react";
import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import type { Category } from "../../FlightPlan/Common/filterFeatures";
import {
  filterDisplayedGeometries,
  filterDisplayedPoints,
} from "./stepContentFilters";

export function useStepContentDisplayed(input: {
  filteredPoints: EnrichedPointType[];
  filteredGeometries: Geometry[];
  selectedPlanPointIds: number[];
}) {
  // Text/category filtering happens in FeatureSelection; only exclude plan points here.
  const displayedPoints = useMemo(
    () =>
      filterDisplayedPoints({
        points: input.filteredPoints,
        filterTerm: "",
        selectedPlanPointIds: input.selectedPlanPointIds,
      }),
    [input.filteredPoints, input.selectedPlanPointIds]
  );

  const displayedGeometries = useMemo(
    () => filterDisplayedGeometries(input.filteredGeometries, ""),
    [input.filteredGeometries]
  );

  return { displayedPoints, displayedGeometries };
}

export function useStepContentLocalState() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [selectedGeometries, setSelectedGeometries] = useState<number[]>([]);
  const [filteredGeometries, setFilteredGeometries] = useState<Geometry[]>([]);
  return {
    search,
    setSearch,
    category,
    setCategory,
    selectedGeometries,
    setSelectedGeometries,
    filteredGeometries,
    setFilteredGeometries,
  };
}
