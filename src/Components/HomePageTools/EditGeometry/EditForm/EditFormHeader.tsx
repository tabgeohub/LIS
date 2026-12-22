import { TbLine, TbPolygon } from "react-icons/tb";
import { Geometry } from "hooks/features";
import { geometryDisplayName } from "./helpers/labels";

export default function EditFormHeader({ geometry }: { geometry: Geometry }) {
  return (
    <div className="flight-plan-card mb-3 items-center gap-3 p-3">
      <span className={`grid size-9 shrink-0 place-items-center rounded-md ${geometry.type === "polygon" ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-700"}`}>
      {geometry.type === "polygon" ? (
        <TbPolygon className="size-5" aria-hidden />
      ) : (
        <TbLine className="size-5" aria-hidden />
      )}
      </span>
      <div className="min-w-0">
        <p className="break-words text-sm font-semibold text-shell-text">{geometryDisplayName(geometry)}</p>
        <p className="text-sm text-shell-label">{geometry.type === "polygon" ? "Veelhoek" : "Lijn"}</p>
      </div>
    </div>
  );
}
