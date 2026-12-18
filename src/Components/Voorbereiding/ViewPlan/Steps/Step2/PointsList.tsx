import { useMemo, useState } from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";
import { TbLine, TbPolygon } from "react-icons/tb";
import { useOpenTable } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { useContent } from "hooks/useContent";

export default function PointsList({
  clickedPoint, clickedGeometry, selectTargetPoint, selectTargetGeometry,
}: {
  clickedPoint: number;
  clickedGeometry: number | null;
  selectTargetPoint: (index: number) => void;
  selectTargetGeometry: (id: number) => void;
}) {
  const { pointsTable, geometriesTable } = useOpenTable();
  const [filter, setFilter] = useState("");
  const [tab, setTab] = useState<"points" | "geometries">("points");
  const logAction = useLogAction();
  const content = useContent();
  usePanelHelp(content.voorbereiding.vluchtplanInformatie.step2.text);
  const term = filter.trim().toLocaleLowerCase("nl");
  const points = useMemo(() => pointsTable.map((point, index) => ({ point, index }))
    .filter(({ point }) => (point.omschrijving || "").toLocaleLowerCase("nl").includes(term)), [pointsTable, term]);
  const geometries = (geometriesTable ?? []).filter((geometry) =>
    (geometry.omschrijving || "").toLocaleLowerCase("nl").includes(term));

  return (
    <section className="space-y-3 p-3">
      <div className="flex gap-1 border-b border-border" aria-label="Planonderdelen">
        {(["points", "geometries"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={tab === value}
            onClick={() => { setTab(value); setFilter(""); }}
            className={`border-b-2 px-2 py-2 text-sm font-medium ${tab === value ? "border-primary text-primary" : "border-transparent text-slate-600"}`}>
            {value === "points" ? "Aandachtspunten" : "Geometrieën"} ({value === "points" ? pointsTable.length : geometriesTable?.length ?? 0})
          </button>
        ))}
      </div>
      <label className="flex items-center gap-2 rounded-md border border-slate-300 px-2 py-2 text-slate-500">
        <FiSearch aria-hidden />
        <input type="search" aria-label="Filter planonderdelen" placeholder="Filter onderdelen"
          value={filter} onChange={(e) => setFilter(e.target.value)}
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none" />
      </label>
      <div className="space-y-1.5">
        {tab === "points" ? points.map(({ point, index }) => (
          <button key={point.id} type="button" aria-pressed={clickedGeometry === null && clickedPoint === index}
            className="flight-plan-card w-full items-center gap-2 p-2 text-left"
            data-selected={clickedGeometry === null && clickedPoint === index}
            onClick={() => {
              selectTargetPoint(index);
              logAction({ message: "User clicked a point", step: "View plan - Step 2", newData: { pointId: point.id } });
            }}>
            <FiMapPin className="shrink-0 text-primary" aria-hidden />
            <span className="min-w-0 break-words text-sm font-medium">{point.omschrijving || `Aandachtspunt ${point.id}`}</span>
          </button>
        )) : geometries.map((geometry) => (
          <button key={geometry.id} type="button" aria-pressed={clickedGeometry === geometry.id}
            className="flight-plan-card w-full items-center gap-2 p-2 text-left"
            data-selected={clickedGeometry === geometry.id}
            onClick={() => {
              selectTargetGeometry(geometry.id);
              logAction({ message: "User clicked a geometry", step: "View plan - Step 2", newData: { geometryId: geometry.id } });
            }}>
            {geometry.type === "polygon" ? <TbPolygon className="shrink-0 text-amber-600" /> : <TbLine className="shrink-0 text-green-600" />}
            <span className="min-w-0 break-words text-sm font-medium">{geometry.omschrijving || `Geometrie ${geometry.id}`}</span>
          </button>
        ))}
        {(tab === "points" ? points.length === 0 : geometries.length === 0) &&
          <p className="py-4 text-center text-sm text-slate-500">{term ? "Geen resultaten gevonden." : "Geen onderdelen beschikbaar."}</p>}
      </div>
    </section>
  );
}
