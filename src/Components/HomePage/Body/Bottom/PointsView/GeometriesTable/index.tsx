import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useOpenTable } from "hooks/zustand/ui";
import { Geometry } from "hooks/features";
import { PointsViewTableFrame } from "../common/PointsViewTableFrame";
import useGeometryListMapActions from "hooks/hover-click/useGeometryListMapActions";
import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { TfiMoreAlt } from "react-icons/tfi";
import { TbPolygon, TbLine } from "react-icons/tb";
import {
  GEOMETRY_MORE_TITLE,
  geometryTypeLabel,
  rowIconButtonClass,
  starButtonLabel,
  tableCellClass,
} from "../../bottomPanelClasses";
import DraggableTableHeader from "../common/components/DraggableTableHeader";

const allColumnsGeometries = [
  "omschrijving",
  "type",
  "regio_id",
  "herhalen",
  "vertrouwelijk",
  "activiteit",
  "organisatie",
  "specifiek_letten_op",
  "points_count",
];

export default function GeometriesTable({
  starredGeometries,
  setStarredGeometries,
  handleDragStart,
  handleDragOver,
  handleDrop,
  removeColumn,
  containerHeight,
  containerWidth,
}: any) {
  const activities = useConstSelectOptions("activiteiten");
  const organizations = useConstSelectOptions("organisaties");

  const { geometriesTable } = useOpenTable();

  const [visibleColumnsGeometries, setVisibleColumnsGeometries] =
    useState(allColumnsGeometries);

  const { hoverGeometry, clearHover, goToGeometry, toggleStarGeometry } =
    useGeometryListMapActions({
      starredGeometries,
      setStarredGeometries,
    });

  return (
    <PointsViewTableFrame containerHeight={containerHeight}>
        <DraggableTableHeader
          columns={visibleColumnsGeometries}
          setColumns={setVisibleColumnsGeometries}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          removeColumn={removeColumn}
        />

        <tbody>
          {geometriesTable.map((geometry: Geometry, index: number) => {
            const isStarred = starredGeometries.some(
              (g: Geometry) => g.id === geometry.id
            );
            // Get first point data
            const firstPoint = geometry.points && geometry.points.length > 0 ? geometry.points[0] : null;
            
            return (
              <tr
                key={geometry.id}
                className={`relative px-2 py-6 ${
                  isStarred
                    ? "bg-primary-muted"
                    : index % 2 === 0
                    ? "bg-white hover:bg-primary-muted"
                    : "bg-surface hover:bg-primary-muted"
                }`}
                onMouseEnter={() => hoverGeometry(geometry)}
                onMouseLeave={clearHover}
                onClick={() => goToGeometry(geometry)}
              >
                <td className="px-2 py-1 align-middle">
                  <div className="flex items-center gap-1 leading-none">
                    <button
                      type="button"
                      aria-pressed={isStarred}
                      aria-label={starButtonLabel(isStarred)}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStarGeometry(geometry);
                      }}
                      className={rowIconButtonClass}
                    >
                      <FaStar
                        aria-hidden
                        className={`block h-4 w-4 shrink-0 ${
                          isStarred ? "text-primary" : "text-text-muted"
                        }`}
                      />
                    </button>

                    {/* Geometry popup functionality not yet implemented */}
                    <button
                      type="button"
                      className={`${rowIconButtonClass} opacity-50 cursor-not-allowed`}
                      disabled
                      title={GEOMETRY_MORE_TITLE}
                      aria-label={GEOMETRY_MORE_TITLE}
                    >
                      <TfiMoreAlt aria-hidden className="block h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </td>

                {visibleColumnsGeometries.map((col: string) => (
                  <td key={col} className={tableCellClass}>
                    {col === "type" ? (
                      <div className="flex items-center gap-1" title={geometryTypeLabel(geometry.type)}>
                        {geometry.type === "polygon" ? (
                          <TbPolygon className="text-yellow-500" />
                        ) : (
                          <TbLine className="text-green-500" />
                        )}
                        <span>{geometryTypeLabel(geometry.type)}</span>
                      </div>
                    ) : col === "activiteit" ? (
                      firstPoint && (firstPoint as any).activiteit_id
                        ? activities.find((a) => a.value === (firstPoint as any).activiteit_id)?.label || (firstPoint as any).activiteit_id
                        : geometry.activiteit
                        ? activities.find((a) => a.value === geometry.activiteit)?.label || geometry.activiteit
                        : ""
                    ) : col === "organisatie" ? (
                      firstPoint && (firstPoint as any).organisatie_id
                        ? organizations.find((o) => o.value === (firstPoint as any).organisatie_id)?.label || (firstPoint as any).organisatie_id
                        : geometry.organisatie
                        ? organizations.find((o) => o.value === geometry.organisatie)?.label || geometry.organisatie
                        : ""
                    ) : col === "points_count" ? (
                      geometry.points?.length || 0
                    ) : col === "herhalen" ? (
                      firstPoint && (firstPoint as any).herhalen !== undefined
                        ? typeof (firstPoint as any).herhalen === "number"
                          ? (firstPoint as any).herhalen === 1
                            ? "Ja"
                            : "Nee"
                          : (firstPoint as any).herhalen === true
                          ? "Ja"
                          : "Nee"
                        : typeof geometry.herhalen === "number"
                        ? geometry.herhalen === 1
                          ? "Ja"
                          : "Nee"
                        : geometry.herhalen === true
                        ? "Ja"
                        : "Nee"
                    ) : col === "vertrouwelijk" ? (
                      firstPoint && (firstPoint as any).vertrouwelijk !== undefined
                        ? typeof (firstPoint as any).vertrouwelijk === "number"
                          ? (firstPoint as any).vertrouwelijk === 1
                            ? "Ja"
                            : "Nee"
                          : (firstPoint as any).vertrouwelijk === true
                          ? "Ja"
                          : "Nee"
                        : typeof geometry.vertrouwelijk === "number"
                        ? geometry.vertrouwelijk === 1
                          ? "Ja"
                          : "Nee"
                        : geometry.vertrouwelijk === true
                        ? "Ja"
                        : "Nee"
                    ) : col === "regio_id" ? (
                      firstPoint && (firstPoint as any).regio_id
                        ? (firstPoint as any).regio_id
                        : geometry.regio_id || ""
                    ) : col === "specifiek_letten_op" ? (
                      firstPoint && (firstPoint as any).specifiek_letten_op
                        ? (firstPoint as any).specifiek_letten_op
                        : geometry.specifiek_letten_op || ""
                    ) : col === "omschrijving" ? (
                      geometry.omschrijving || ""
                    ) : (
                      // For any other column, try first point first, then geometry
                      (firstPoint && (firstPoint as any)[col]) || (geometry[col as keyof Geometry] as any) || ""
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
    </PointsViewTableFrame>
  );
}

