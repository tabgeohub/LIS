import { TbPolygon, TbLine } from "react-icons/tb";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import { geometryDisplayName } from "./EditForm/helpers/labels";
import type { Geometry } from "hooks/features";

type Props = {
  geometry: Geometry;
  selected: boolean;
  onSelect: (geometry: Geometry) => void;
};

export default function SingleGeometry({
  geometry,
  selected,
  onSelect,
}: Props) {
  const { handleHoveredGeometry, handleRemoveHoveredGeometry } =
    useGeometryListHover();
  const geometryTypeLabel = geometry.type === "polygon" ? "Veelhoek" : "Lijn";

  return (
    <button
      type="button"
      aria-pressed={selected}
      className="flight-plan-card w-full cursor-pointer flex-col gap-2 p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      data-selected={selected ? true : undefined}
      onMouseEnter={() => handleHoveredGeometry(geometry)}
      onMouseLeave={handleRemoveHoveredGeometry}
      onClick={() => onSelect(geometry)}
    >
      <div className="flex w-full items-center gap-3">
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-md ${
            geometry.type === "polygon"
              ? "bg-amber-50 text-amber-800"
              : "bg-green-50 text-green-700"
          }`}
        >
          {geometry.type === "polygon" ? (
            <TbPolygon className="size-5" aria-hidden />
          ) : (
            <TbLine className="size-5" aria-hidden />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-shell-text">
            {geometryDisplayName(geometry)}
          </p>
          <p className="mt-0.5 text-sm text-shell-label">
            Type: {geometryTypeLabel}
          </p>
        </div>
      </div>
    </button>
  );
}
