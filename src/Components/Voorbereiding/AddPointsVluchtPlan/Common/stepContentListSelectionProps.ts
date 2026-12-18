import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import type { Category } from "../../FlightPlan/Common/filterFeatures";

/** Shared list selection props for AddPointsVluchtPlan step content. */
export type StepContentListSelectionProps = {
  search: string;
  setSearch: (value: string) => void;
  category: Category;
  setCategory: (value: Category) => void;
  setOpenFilter: (value: boolean) => void;
  selectedGeometries: number[];
  setSelectedGeometries: (value: number[]) => void;
  setFilteredGeometries: (value: Geometry[]) => void;
  filteredGeometries: Geometry[];
  displayedGeometries: Geometry[];
  selectedPoints: number[];
  setSelectedPoints: (value: number[]) => void;
  displayedPoints: EnrichedPointType[];
  buttons: React.ReactNode;
};
