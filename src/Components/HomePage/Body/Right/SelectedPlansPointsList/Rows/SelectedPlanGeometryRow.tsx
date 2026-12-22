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
    <div className="p-3 transition-colors duration-theme hover:bg-shell-hover">
      <div className="flex items-start gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-md ${isPolygon ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"}`}>
        {isPolygon ? (
          <TbPolygon className="size-5" aria-hidden />
        ) : (
          <TbLine className="size-5" aria-hidden />
        )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-shell-text">
            {geometryLabel}
          </p>
          <p className="break-words text-sm text-shell-label">
            <span>Vluchtnummer : </span>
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
