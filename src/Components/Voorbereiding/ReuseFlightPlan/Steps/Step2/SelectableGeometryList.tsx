import { Geometry } from "hooks/features";
import FeatureCard from "../../../FlightPlan/Common/FeatureCard";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import { reuseSectionListClass } from "./reuseStep2Chrome";

export default function SelectableGeometryList({
  geometries,
  selectedIds,
  setSelectedIds,
}: {
  geometries: Geometry[];
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  showTypeIcon?: boolean;
}) {
  const hover = useGeometryListHover();
  const selected = new Set(selectedIds);

  const toggle = (id: number) =>
    setSelectedIds(
      selected.has(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id]
    );

  return (
    <div className={reuseSectionListClass}>
      {geometries.map((geometry) => (
        <FeatureCard
          key={geometry.id}
          type={geometry.type === "polygon" ? "polygon" : "line"}
          density="name"
          title={geometry.omschrijving || `Geometrie ${geometry.id}`}
          repeat={Number(geometry.herhalen) === 1}
          selected={selected.has(geometry.id)}
          onMouseEnter={() => hover.handleHoveredGeometry(geometry)}
          onMouseLeave={hover.handleRemoveHoveredGeometry}
          onToggle={() => toggle(geometry.id)}
        />
      ))}
    </div>
  );
}
