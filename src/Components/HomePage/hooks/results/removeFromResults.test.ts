import { readFileSync } from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import type { EnrichedPointType, FlightPlanType } from "Types";
import { useMapViewState } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui/showTable";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { usePointsStore } from "hooks/features/usePointsStore";
import {
  hidePointFromMap,
  hidePointFromTable,
  isPointsTablePlanMembership,
} from "./hidePointFromTable";

const srcRoot = path.resolve(__dirname, "../../../..");
const readSrc = (file: string) => readFileSync(path.join(srcRoot, file), "utf8");
const point = (id: number) => ({ id, omschrijving: `Punt ${id}` }) as EnrichedPointType;
const plan = { id: 7 } as FlightPlanType;

describe("Verwijderen uit resultaten", () => {
  beforeEach(() => {
    useOpenTable.setState({ pointsTable: [point(1), point(2)] });
    useViewPlanState.setState({ selectedPlan: null, step: 1 });
  });

  it("drops the point from the visible table", () => {
    hidePointFromTable(1);

    expect(useOpenTable.getState().pointsTable.map((p) => p.id)).toEqual([2]);
  });

  it("keeps every point while an open flight plan saves from this table", () => {
    useViewPlanState.setState({ selectedPlan: plan, step: 2 });

    hidePointFromTable(1);

    expect(useOpenTable.getState().pointsTable.map((p) => p.id)).toEqual([1, 2]);
  });

  it("takes the marker off the map but keeps the point for the next reset", () => {
    usePointsStore.setState({
      points: [point(1), point(2)],
      dbPoints: [point(1), point(2)],
    });

    hidePointFromMap(1);

    expect(usePointsStore.getState().points.map((p) => p.id)).toEqual([2]);
    expect(usePointsStore.getState().dbPoints.map((p) => p.id)).toEqual([1, 2]);
  });

  it("clears that point's highlight and star, but not a plan outline with the same id", () => {
    const graphic = (id: number, type: string) => ({ attributes: { id }, geometry: { type } });
    const layerWith = (...graphics: ReturnType<typeof graphic>[]) => ({
      graphics: Object.assign(graphics, {
        removeMany(this: unknown[], removed: unknown[]) {
          removed.forEach((item) => this.splice(this.indexOf(item), 1));
        },
      }),
    });
    const stars = layerWith(graphic(1, "point"), graphic(1, "polygon"), graphic(2, "point"));
    const highlights = layerWith(graphic(1, "point"), graphic(2, "point"));
    useMapViewState.setState({
      graphicsLayer: stars as never,
      yellowGraphicsLayer: highlights as never,
    });

    hidePointFromMap(1);

    expect([...stars.graphics]).toEqual([graphic(1, "polygon"), graphic(2, "point")]);
    expect([...highlights.graphics]).toEqual([graphic(2, "point")]);
    useMapViewState.setState({ graphicsLayer: null, yellowGraphicsLayer: null });
  });

  it("treats the table as plan membership only once a plan is opened", () => {
    expect(isPointsTablePlanMembership({ selectedPlan: null, step: 2 })).toBe(false);
    expect(isPointsTablePlanMembership({ selectedPlan: plan, step: 1 })).toBe(false);
    expect(isPointsTablePlanMembership({ selectedPlan: plan, step: 2 })).toBe(true);
  });

  it.each([
    "Components/HomePage/Body/Bottom/ClickedPointFunctions.tsx",
    "Components/HomePage/Body/Bottom/ClickedTableFunctions/PlansList.tsx",
  ])("has no delete request in %s", (file) => {
    const source = readSrc(file);

    expect(source).toContain("removeFromResults");
    expect(source).not.toMatch(/useDeleteData|deleteData|apiDelete|axios|fetch\(/);
  });
});
