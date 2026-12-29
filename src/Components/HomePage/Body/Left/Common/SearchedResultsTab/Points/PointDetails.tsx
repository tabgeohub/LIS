import PointDetailsPanel from "Components/HomePage/Body/Left/Common/PointDetailsPanel";
import { EnrichedPointType } from "Types";

export default function PointDetails({
  setFase,
  clickedPoint,
  onRemovePoint,
}: {
  setFase: (value: string) => void;
  clickedPoint: EnrichedPointType | undefined;
  onRemovePoint: (id: number) => void;
}) {
  return (
    <PointDetailsPanel
      clickedPoint={clickedPoint}
      onBack={() => setFase("points")}
      onRemoveFromResults={(point) => {
        onRemovePoint(point.id);
        setFase("points");
      }}
    />
  );
}
