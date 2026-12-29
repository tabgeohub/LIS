import { FaMapPin } from "react-icons/fa";
import type { GeometryPointRow } from "./helpers/pointTypes";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { FiChevronRight } from "react-icons/fi";

export default function EditGeometryPointsList({
  points,
  onEditPoint,
  onVertexHover,
}: {
  points: GeometryPointRow[];
  onEditPoint: (pointId: number) => void;
  onVertexHover?: (pointId: number | null) => void;
}) {
  usePanelHelp(
    points.length === 0
      ? null
      : "Kies een punt om coördinaten en omschrijving aan te passen."
  );

  if (points.length === 0) {
    return (
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-3">
        <p className="rounded-card border border-shell-border bg-white p-4 text-sm text-shell-label">
          Deze geometrie heeft geen punten.
        </p>
      </div>
    );
  }

  return (
    <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
      <h3 className="mb-3 text-sm font-semibold text-shell-text">Punten</h3>
      <ul className="space-y-2">
        {points.map((p, index) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onEditPoint(p.id)}
              onMouseEnter={() => onVertexHover?.(p.id)}
              onMouseLeave={() => onVertexHover?.(null)}
              className="flight-plan-card flex w-full items-center gap-3 p-3 text-left hover:border-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FaMapPin className="size-5" aria-hidden /></span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-semibold text-shell-text">
                  {p.omschrijving?.trim() || `Punt ${index + 1}`}
                </p>
                <p className="mt-1 break-words text-sm text-shell-label">
                  ID {p.id}
                  {typeof p.latitude === "number" &&
                    typeof p.longitude === "number" &&
                    Number.isFinite(p.latitude) &&
                    Number.isFinite(p.longitude) && (
                      <>
                        {" "}
                        · WGS84 {p.latitude.toFixed(5)}, {p.longitude.toFixed(5)}
                      </>
                    )}
                </p>
              </div>
              <span className="shrink-0 text-sm text-primary">Bewerken</span>
              <FiChevronRight className="size-4 shrink-0 text-shell-caption" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
