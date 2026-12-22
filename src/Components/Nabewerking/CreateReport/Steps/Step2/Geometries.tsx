import { FinishedGeometryType } from "Types/finished_plans";
import { TbLine, TbPolygon } from "react-icons/tb";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";

interface GeometriesProps {
  geometries: FinishedGeometryType[];
  selectedGeometries: number[];
  onSelectGeometry: (geometry: FinishedGeometryType) => void;
  onFocusGeometry: (geometryId: number) => void;
}

export default function Geometries({
  geometries,
  selectedGeometries,
  onSelectGeometry,
  onFocusGeometry,
}: GeometriesProps) {
  const {
    handleHoveredGeometry,
    handleRemoveHoveredGeometry,
  } = useGeometryListHover();

  return (
    <>
      {geometries.map((geometry) => (
        <div
          className="flight-plan-card items-center gap-3 p-3"
          data-selected={selectedGeometries.includes(geometry.id)}
          key={geometry.id}
          onMouseEnter={() => handleHoveredGeometry(geometry)}
          onMouseLeave={handleRemoveHoveredGeometry}
        >
          <input
            type="checkbox"
            className="checkboxClass"
            onChange={() => onSelectGeometry(geometry)}
            checked={selectedGeometries.includes(geometry.id)}
            aria-label={`Selecteer ${geometry.geometry_omschrijving || `Geometrie ${geometry.id}`}`}
          />
          <button type="button"
            onClick={() => onFocusGeometry(geometry.id)}
            className="flex min-w-0 flex-1 items-center gap-3 rounded text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className={`grid size-9 shrink-0 place-items-center rounded-md ${geometry.geometry_type === "polygon" ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-700"}`}>
            {geometry.geometry_type === "polygon" ? (
              <TbPolygon className="size-5" aria-hidden />
            ) : (
              <TbLine className="size-5" aria-hidden />
            )}
            </span>
            <span className="min-w-0"><span className="block break-words font-semibold text-shell-text">{geometry.geometry_omschrijving || `Geometrie ${geometry.id}`}</span><span className="mt-1 block text-sm text-shell-label">{geometry.geometry_type === "polygon" ? "Veelhoek" : "Lijn"}</span></span>
          </button>
        </div>
      ))}
    </>
  );
}



