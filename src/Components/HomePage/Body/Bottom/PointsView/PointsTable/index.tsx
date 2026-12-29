import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useOpenAllTable } from "hooks/zustand/ui";
import { useOpenTable } from "hooks/zustand/ui";
import { EnrichedPointType } from "Types";
import { PointsViewTableFrame } from "../common/PointsViewTableFrame";

import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { TfiMoreAlt } from "react-icons/tfi";
import usePointListMapActions from "hooks/hover-click/usePointListMapActions";

import { POINT_CORE_DISPLAY_COLUMNS } from "helpers/points/pointColumnKeys";
import {
  MORE_ACTIONS_LABEL,
  rowIconButtonClass,
  starButtonLabel,
  tableCellClass,
} from "../../bottomPanelClasses";
import DraggableTableHeader from "../common/components/DraggableTableHeader";

const allColumnsPoints = [...POINT_CORE_DISPLAY_COLUMNS];

export default function PointsTable({
  starredPoints,
  setStarredPoints,
  handleDragStart,
  handleDragOver,
  handleDrop,
  removeColumn,
  setClickedPoint,
  setClickedPointPosition,
  containerHeight,
  containerWidth,
}: any) {
  const activities = useConstSelectOptions("activiteiten");
  const organizations = useConstSelectOptions("organisaties");

  useOpenAllTable(); // kept if you need elsewhere
  const { pointsTable } = useOpenTable();

  const [visibleColumnsPoints, setVisibleColumnsPoints] =
    useState(allColumnsPoints);

  const { hoverPoint, clearHover, goToPoint, toggleStarPoint } =
    usePointListMapActions({
      starredPoints,
      setStarredPoints,
    });

  return (
    <PointsViewTableFrame containerHeight={containerHeight}>
        <DraggableTableHeader
          columns={visibleColumnsPoints}
          setColumns={setVisibleColumnsPoints}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          removeColumn={removeColumn}
        />

        <tbody>
          {pointsTable.map((point: EnrichedPointType, index: number) => {
            const isStarred = starredPoints.some(
              (p: EnrichedPointType) => p.id === point.id
            );
            return (
              <tr
                key={index}
                className={`relative px-2 py-6 ${
                  isStarred
                    ? "bg-primary-muted"
                    : index % 2 === 0
                    ? "bg-white hover:bg-primary-muted"
                    : "bg-surface hover:bg-primary-muted"
                }`}
                onMouseEnter={() => hoverPoint(point)}
                onMouseLeave={clearHover}
                onClick={() => goToPoint(point)}
              >
                <td className="px-2 py-1 align-middle">
                  <div className="flex items-center gap-1 leading-none">
                    <button
                      type="button"
                      aria-pressed={isStarred}
                      aria-label={starButtonLabel(isStarred)}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStarPoint(point);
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

                    <button
                      type="button"
                      aria-label={MORE_ACTIONS_LABEL}
                      onClick={(e) => {
                        const rect = (
                          e.currentTarget as HTMLButtonElement
                        ).getBoundingClientRect();

                        setClickedPoint(point);

                        setClickedPointPosition({
                          top: rect.bottom,
                          left: rect.left,
                        });
                      }}
                      className={rowIconButtonClass}
                    >
                      <TfiMoreAlt aria-hidden className="block h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </td>

                {visibleColumnsPoints.map((col: string) => {
                  const value =
                    col === "activiteit_id"
                      ? activities.find(
                          (a) =>
                            a.value === point[col as keyof EnrichedPointType]
                        )?.label
                      : col === "organisatie_id"
                      ? organizations.find(
                          (o) =>
                            o.value === point[col as keyof EnrichedPointType]
                        )?.label
                      : (point[col as keyof EnrichedPointType] as any);
                  const text = value == null ? "" : String(value);
                  return (
                    <td key={col} className={tableCellClass} title={text}>
                      {text}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
    </PointsViewTableFrame>
  );
}
