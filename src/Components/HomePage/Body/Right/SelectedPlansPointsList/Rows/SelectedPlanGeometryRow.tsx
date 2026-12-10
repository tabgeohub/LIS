import { TbLine, TbPolygon } from "react-icons/tb";
import { FinishedGeometryType } from "Types/finished_plans";
import SelectedPlanRowActions from "./SelectedPlanRowActions";

export default function SelectedPlanGeometryRow({
  geometry,
  geometryLabel,
  vluchtnummers,
  detailHref,
  onDropdownClick,
  accordionOpen,
}: {
  geometry: FinishedGeometryType;
  geometryLabel: string;
  vluchtnummers: string[];
  detailHref: string;
  onDropdownClick?: () => void;
  accordionOpen?: boolean;
}) {
  const isPolygon = (geometry.geometry_type || "")
    .toLowerCase()
    .includes("polygon");

  return (
    <div className="px-3 py-2 transition-colors duration-theme hover:bg-primary-muted">
      <div className="flex items-start gap-2">
        {isPolygon ? (
          <TbPolygon className="mt-0.5 size-4 shrink-0 text-yellow-500" />
        ) : (
          <TbLine className="mt-0.5 size-4 shrink-0 text-green-500" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-text">
            {geometryLabel}
          </p>
          <p className="break-words text-[10px] text-text-muted">
            <span className="text-text-disabled">Vluchtnummer : </span>
            {vluchtnummers.join(" / ")}
          </p>
        </div>
        <SelectedPlanRowActions
          detailHref={detailHref}
          onDropdownClick={onDropdownClick}
          accordionOpen={accordionOpen}
        />
      </div>
    </div>
  );
}
