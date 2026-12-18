import { useMemo, useState } from "react";
import { usePointsStore } from "hooks/features";
import { useGeometriesStore, type Geometry } from "hooks/features";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import type { EnrichedPointType } from "Types";
import type { Category } from "../../../FlightPlan/Common/filterFeatures";
import {
  filterGeometriesNotInPlan,
  filterPointsNotInPlan,
} from "./filterAddPointToPlanItems";

export function useAddPointToPlanSelections() {
  const { dbPoints } = usePointsStore();
  const { dbGeometries } = useGeometriesStore();
  const { selectedPlan } = useViewPlanState();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedPointIds, setSelectedPointIds] = useState<number[]>([]);
  const [selectedGeometryIds, setSelectedGeometryIds] = useState<number[]>([]);
  const [criteriaPoints, setCriteriaPoints] = useState<EnrichedPointType[] | null>(
    null
  );
  const [criteriaGeometries, setCriteriaGeometries] = useState<Geometry[] | null>(
    null
  );

  const availablePoints = useMemo(
    () => filterPointsNotInPlan(dbPoints, selectedPlan),
    [dbPoints, selectedPlan]
  );
  const availableGeometries = useMemo(
    () => filterGeometriesNotInPlan(dbGeometries, selectedPlan),
    [dbGeometries, selectedPlan]
  );

  return {
    dbPoints,
    search,
    setSearch,
    category,
    setCategory,
    openFilter,
    setOpenFilter,
    selectedPointIds,
    setSelectedPointIds,
    selectedGeometryIds,
    setSelectedGeometryIds,
    filteredPoints: criteriaPoints ?? availablePoints,
    filteredGeometries: criteriaGeometries ?? availableGeometries,
    setCriteriaPoints,
    setCriteriaGeometries,
    availablePoints,
    availableGeometries,
  };
}
