import { useEffect, useMemo, useState, type ReactNode } from "react";
import { matchesGeometryRepeat } from "@helpers/geometry/matchesGeometryRepeat";
import { useGeometriesStore, usePointsStore, type Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import FeatureSelection from "../../FlightPlan/Common/FeatureSelection";
import Filter from "../../FlightPlan/Common/Filter";
import type { Category } from "../../FlightPlan/Common/filterFeatures";

type Props = {
  herhalen: boolean;
  helpText: string;
  stepLabel: string;
  selectedPoints: number[];
  setSelectedPoints: (ids: number[]) => void;
  selectedGeometries: number[];
  setSelectedGeometries: (ids: number[]) => void;
  footer: ReactNode;
};

export default function TemplateSelectionStep(props: Props) {
  const { dbPoints, setPoints } = usePointsStore();
  const { dbGeometries, setGeometries } = useGeometriesStore();
  const [openFilter, setOpenFilter] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [filteredPoints, setFilteredPoints] = useState<EnrichedPointType[]>();
  const [filteredGeometries, setFilteredGeometries] = useState<Geometry[]>();

  const points = useMemo(
    () =>
      dbPoints.filter(
        (point) => Number(point.herhalen) === Number(props.herhalen)
      ),
    [dbPoints, props.herhalen]
  );
  const geometries = useMemo(
    () =>
      dbGeometries.filter((geometry) =>
        matchesGeometryRepeat(geometry, props.herhalen)
      ),
    [dbGeometries, props.herhalen]
  );

  useEffect(() => {
    setPoints(points);
  }, [points, setPoints]);

  useEffect(() => {
    setGeometries(filteredGeometries ?? geometries);
  }, [geometries, filteredGeometries, setGeometries]);

  useEffect(() => {
    if (!dbGeometries.length) return;
    const ids = new Set(geometries.map((item) => item.id));
    const valid = props.selectedGeometries.filter((id) => ids.has(id));
    if (valid.length !== props.selectedGeometries.length) {
      props.setSelectedGeometries(valid);
    }
  }, [
    dbGeometries,
    geometries,
    props.selectedGeometries,
    props.setSelectedGeometries,
  ]);

  if (openFilter) {
    return (
      <div className="h-full p-1.5">
        <Filter
          herhalen={props.herhalen}
          setFilteredPoints={setFilteredPoints}
          setFilteredGeometries={setFilteredGeometries}
          setOpenFilter={setOpenFilter}
        />
      </div>
    );
  }

  return (
    <FeatureSelection
      herhalen={props.herhalen}
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      points={filteredPoints ?? points}
      geometries={filteredGeometries ?? geometries}
      selectedPoints={props.selectedPoints}
      setSelectedPoints={props.setSelectedPoints}
      selectedGeometries={props.selectedGeometries}
      setSelectedGeometries={props.setSelectedGeometries}
      openFilter={() => setOpenFilter(true)}
      footer={props.footer}
      helpText={props.helpText}
      stepLabel={props.stepLabel}
    />
  );
}
