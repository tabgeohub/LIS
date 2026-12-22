import { FinishedGeometryType } from "Types/finished_plans";
import useLogAction from "hooks/useLogAction";
import useGeometryClick from "hooks/hover-click/useGeometryClick";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import { TbLine, TbPolygon } from "react-icons/tb";
import { ObservationCard } from "./ObservationCard";
import { geometryHasAttachments } from "./singleGeometryHelpers";

type Props = {
  geometry: FinishedGeometryType;
  selectedGeometry: FinishedGeometryType | null;
  setSelectedGeometry: (value: FinishedGeometryType) => void;
};

export default function SingleGeometry({
  geometry,
  selectedGeometry,
  setSelectedGeometry,
}: Props) {
  const { handleHoveredGeometry, handleRemoveHoveredGeometry } =
    useGeometryListHover();
  useGeometryClick({ selectedGeometry });
  const logAction = useLogAction();
  const selected = selectedGeometry?.id === geometry.id;

  return (
    <ObservationCard
      title={geometry.geometry_omschrijving || `Geometrie ${geometry.id}`}
      type={geometry.geometry_type === "polygon" ? "Veelhoek" : "Lijn"}
      icon={geometry.geometry_type === "polygon" ? TbPolygon : TbLine}
      tone={geometry.geometry_type === "polygon" ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-700"}
      selected={selected}
      attachmentCount={geometryHasAttachments(geometry).attachmentCount}
      onMouseEnter={() => handleHoveredGeometry(geometry)}
      onMouseLeave={handleRemoveHoveredGeometry}
      onClick={() => {
        setSelectedGeometry(geometry);
        logAction({
          message: `User clicked on geometry ${geometry.geometry_omschrijving}`,
          step: "Second step - Edit point",
        });
      }}
    />
  );
}
