import { useEffect, useMemo, useState, type ReactNode } from "react";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useGeometriesStore, usePointsStore, type Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import { matchesGeometryRepeat } from "@helpers/geometry/matchesGeometryRepeat";
import { useFlightPlanState } from "../useFlightPlanState";
import FeatureSelection from "./FeatureSelection";
import Filter from "./Filter";
import type { Category } from "./filterFeatures";

dayjs.extend(isBetween);

export default function SelectionStep({ herhalen, renderFooter }: {
  herhalen: boolean;
  renderFooter: (setOpenFilter: (value: boolean) => void) => ReactNode;
}) {
  const { dbPoints, setPoints } = usePointsStore();
  const { dbGeometries, setGeometries } = useGeometriesStore();
  const store = useFlightPlanState();
  const [openFilter, setOpenFilter] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [filteredPoints, setFilteredPoints] = useState<EnrichedPointType[]>();
  const [filteredGeometries, setFilteredGeometries] = useState<Geometry[]>();

  const points = useMemo(
    () => dbPoints.filter((point) => Number(point.herhalen) === Number(herhalen)),
    [dbPoints, herhalen]
  );
  const geometries = useMemo(
    () => dbGeometries.filter((geometry) => matchesGeometryRepeat(geometry, herhalen)),
    [dbGeometries, herhalen]
  );

  const selectedGeometries = herhalen ? store.selectedGeometries : store.selectedGeometries2;
  const setSelectedGeometries = herhalen ? store.setSelectedGeometries : store.setSelectedGeometries2;

  useEffect(() => {
    // The advanced point filter reads this full step list on every application.
    setPoints(points);
  }, [points, setPoints]);

  useEffect(() => {
    setGeometries(filteredGeometries ?? geometries);
  }, [geometries, filteredGeometries, setGeometries]);

  useEffect(() => {
    if (!dbGeometries.length) return;
    const ids = new Set(geometries.map((item) => item.id));
    const valid = selectedGeometries.filter((id) => ids.has(id));
    if (valid.length !== selectedGeometries.length) setSelectedGeometries(valid);
  }, [dbGeometries, geometries, selectedGeometries, setSelectedGeometries]);

  if (openFilter) {
    return (
      <div className="h-full p-1.5">
        <Filter
          herhalen={herhalen}
          setFilteredPoints={setFilteredPoints}
          setFilteredGeometries={setFilteredGeometries}
          setOpenFilter={setOpenFilter}
        />
      </div>
    );
  }

  return (
    <FeatureSelection
      herhalen={herhalen}
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      points={filteredPoints ?? points}
      geometries={filteredGeometries ?? geometries}
      selectedPoints={herhalen ? store.selectedPoints : store.selectedPoints2}
      setSelectedPoints={herhalen ? store.setSelectedPoints : store.setSelectedPoints2}
      selectedGeometries={selectedGeometries}
      setSelectedGeometries={setSelectedGeometries}
      openFilter={() => setOpenFilter(true)}
      footer={renderFooter(setOpenFilter)}
    />
  );
}
