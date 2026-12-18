import { TbPolygon, TbLine } from "react-icons/tb";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import ActionButtons from "./ActionButtons";
import { geometryDisplayName } from "./EditForm/helpers/labels";
import type { EditGeometryActionProps } from "./editGeometryActionProps";

export default function SingleGeometry({
  geometry,
  onEditClick,
  onDeleteClick,
}: EditGeometryActionProps) {
  const { handleHoveredGeometry, handleRemoveHoveredGeometry } =
    useGeometryListHover();
  const geometryTypeLabel = geometry.type === "polygon" ? "Veelhoek" : "Lijn";

  return (
    <div
      className="cursor-pointer border-b border-border px-lis-section py-lis-row transition-colors duration-theme hover:bg-primary-muted/40"
      onMouseEnter={() => handleHoveredGeometry(geometry)}
      onMouseLeave={handleRemoveHoveredGeometry}
    >
      <div className="flex items-center gap-x-2">
        {geometry.type === "polygon" ? (
          <TbPolygon className="size-5 shrink-0 text-yellow-500" />
        ) : (
          <TbLine className="size-5 shrink-0 text-green-500" />
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-text">
            {geometryDisplayName(geometry)}
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">
            Type: {geometryTypeLabel}
          </p>
        </div>
      </div>

      <ActionButtons
        geometry={geometry}
        onEditClick={onEditClick}
        onDeleteClick={onDeleteClick}
      />
    </div>
  );
}
