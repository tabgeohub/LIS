import { FaMapMarkedAlt } from "react-icons/fa";
import usePointClick from "hooks/hover-click/usePointClick";
import usePointHover from "hooks/hover-click/usePointHover";
import useLogAction from "hooks/useLogAction";
import { EnrichedPointType } from "Types";
import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useContent } from "hooks/useContent";
import {
  changePointCardClass,
  changePointMetaClass,
  changePointPinTileClass,
  changePointTitleClass,
} from "./changePointChrome";

function optionLabel(
  options: { value: unknown; label: string }[],
  value: unknown
): string {
  const label = options.find((item) => item.value === value)?.label;
  if (typeof label === "string" && label.trim()) return label;
  if (value == null || value === "") return "-";
  return String(value);
}

function displayValue(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : "-";
}

export default function SinglePoint({
  point,
  selectedPoint,
  setSelectedPoint,
}: {
  point: EnrichedPointType;
  selectedPoint: EnrichedPointType | null;
  setSelectedPoint: (value: EnrichedPointType) => void;
}) {
  const logAction = useLogAction();
  const content = useContent();
  const labels = content.voorbereiding.aandachtspuntAanmaken.step2;
  const activities = useConstSelectOptions("activiteiten");
  const organizations = useConstSelectOptions("organisaties");
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  const isSelected = selectedPoint?.id === point.id;
  usePointClick(selectedPoint ? [selectedPoint] : []);

  const details: [string, string][] = [
    [labels.specifiekLettenOp, displayValue(point.specifiek_letten_op)],
    [labels.organisatie, optionLabel(organizations, point.organisatie_id)],
    [labels.activiteit, optionLabel(activities, point.activiteit_id)],
  ];

  return (
    <button
      type="button"
      onMouseEnter={() => handleHoveredPoint(point)}
      onMouseLeave={handleRemoveHoverePoint}
      onClick={() => {
        setSelectedPoint(point);
        logAction({
          message: `User clicked on point ${point.omschrijving}`,
          step: "Second step - Change point",
        });
      }}
      aria-pressed={isSelected}
      className={changePointCardClass(isSelected)}
    >
      <span className={changePointPinTileClass} aria-hidden>
        <FaMapMarkedAlt className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={
            isSelected
              ? "min-w-0 break-words text-sm font-semibold leading-[22px] text-shell-selected-text"
              : changePointTitleClass
          }
        >
          {point.omschrijving}
        </span>
        <span className="mt-2 block space-y-1">
          {details.map(([label, value]) => (
            <span
              key={label}
              className={
                isSelected
                  ? "block text-sm font-normal leading-[22px] text-shell-selected-text"
                  : `block ${changePointMetaClass}`
              }
            >
              <span className="font-medium">{label}:</span> {value}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
