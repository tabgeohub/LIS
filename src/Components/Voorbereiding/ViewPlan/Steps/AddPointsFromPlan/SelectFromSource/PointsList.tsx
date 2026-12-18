import { Dispatch, SetStateAction, useMemo, useState } from "react";
import { EnrichedPointType } from "Types";
import { usePointsStore } from "hooks/features";
import FeatureSelection from "../../../../FlightPlan/Common/FeatureSelection";
import type { Category } from "../../../../FlightPlan/Common/filterFeatures";

type Point = { id: number; omschrijving: string };
type ItemModel = { id: number; title: string; points: Point[] };

export default function PointsList({
  selectedItem,
  selectedPointIds,
  setSelectedPointIds,
}: {
  selectedItem: ItemModel;
  selectedPointIds: number[];
  setSelectedPointIds: Dispatch<SetStateAction<number[]>>;
}) {
  const { dbPoints } = usePointsStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");

  const enrichedPoints = useMemo(() => {
    return selectedItem.points
      .map((pt) => dbPoints.find((dbPt) => dbPt.id === pt.id))
      .filter((pt): pt is EnrichedPointType => pt !== undefined);
  }, [selectedItem.points, dbPoints]);

  return (
    <FeatureSelection
      herhalen={false}
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      points={enrichedPoints}
      geometries={[]}
      selectedPoints={selectedPointIds}
      setSelectedPoints={setSelectedPointIds}
      selectedGeometries={[]}
      setSelectedGeometries={() => undefined}
      openFilter={() => undefined}
      showFilter={false}
      helpText={`Selecteer punten uit '${selectedItem.title}'.`}
      stepLabel="Add points from plan"
      footer={null}
    />
  );
}
