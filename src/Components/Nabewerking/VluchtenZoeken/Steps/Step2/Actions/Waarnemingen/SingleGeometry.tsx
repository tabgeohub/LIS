import { FinishedGeometryType } from "Types/finished_plans";
import useLogAction from "hooks/useLogAction";
import useGeometryClick from "hooks/hover-click/useGeometryClick";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import { SingleGeometryCardBody } from "./SingleGeometryCardBody";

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
    <div
      onMouseEnter={() => handleHoveredGeometry(geometry)}
      onMouseLeave={handleRemoveHoveredGeometry}
      className={`relative cursor-pointer p-1.5 transition-colors ${selected ? "bg-primary-muted" : "hover:bg-primary-muted"}`}
      onClick={() => {
        setSelectedGeometry(geometry);
        logAction({
          message: `User clicked on geometry ${geometry.geometry_omschrijving}`,
          step: "Second step - Edit point",
        });
      }}
    >
      <SingleGeometryCardBody geometry={geometry} />
    </div>
  );
}
