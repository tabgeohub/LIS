import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";

export type Category = "all" | "point" | "line" | "polygon";

export function filterFeatures(
  points: EnrichedPointType[],
  geometries: Geometry[],
  search: string,
  category: Category
) {
  const term = search.trim().toLowerCase();
  const matches = (item: { omschrijving: string }) =>
    (item.omschrijving ?? "").toLowerCase().includes(term);
  const matchingPoints = points.filter(matches);
  const shapes = geometries.filter(matches);
  const lines = shapes.filter((shape) => shape.type === "line");
  const polygons = shapes.filter((shape) => shape.type === "polygon");
  const byCategory = { all: shapes, point: [], line: lines, polygon: polygons };

  return {
    points: category === "all" || category === "point" ? matchingPoints : [],
    geometries: byCategory[category],
    counts: {
      all: matchingPoints.length + shapes.length,
      point: matchingPoints.length,
      line: lines.length,
      polygon: polygons.length,
    },
  };
}

export function updateVisibleSelection(selected: number[], visible: number[], checked: boolean) {
  const ids = new Set(selected);
  for (const id of visible) {
    if (checked) ids.add(id);
    else ids.delete(id);
  }
  return Array.from(ids);
}
