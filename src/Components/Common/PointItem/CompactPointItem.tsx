import { FaMapMarkedAlt } from "react-icons/fa";
import { IoMdImage } from "react-icons/io";
import { useContent } from "hooks/useContent";
import { PointItemViewProps } from "./pointItemTypes";
import { formatFinishedAtDisplay } from "Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/formatFinishedAtDisplay";
import { classNames } from "helpers/dom/classNames";

function displayValue(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : "—";
}

export default function CompactPointItem(props: PointItemViewProps) {
  const { point } = props;
  const content = useContent();
  const labels = content.voorbereiding.aandachtspuntAanmaken.step2;
  const finishedAtDisplay =
    "finished_at" in point
      ? formatFinishedAtDisplay(point.finished_at)
      : undefined;

  const details: [string, string][] = [
    [labels.specifiekLettenOp, displayValue(point.specifiek_letten_op)],
    [labels.organisatie, displayValue(props.organizationLabel)],
    [labels.activiteit, displayValue(props.activityLabel)],
  ];
  if (finishedAtDisplay) {
    details.push(["Afgerond op", finishedAtDisplay]);
  }

  return (
    <button
      type="button"
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      onClick={props.onItemClick}
      aria-pressed={props.isSelected}
      className={classNames(
        "relative w-full border-b border-border p-3 text-left transition-colors duration-theme",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
        props.isSelected
          ? "bg-primary-muted"
          : "bg-white hover:bg-primary-muted"
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <FaMapMarkedAlt aria-hidden className="size-6 shrink-0 text-primary" />
        <p className="min-w-0 break-words text-sm font-semibold text-shell-text">
          {point.omschrijving}
        </p>
      </div>
      <div className="mt-2 space-y-1 text-sm text-shell-label">
        {details.map(([label, value]) => (
          <p key={label}>
            <span className="font-medium">{label}:</span> {value}
          </p>
        ))}
      </div>
      {props.attachmentCount > 0 && (
        <div className="absolute bottom-3 right-3" aria-hidden>
          <IoMdImage className="size-4 text-text-muted" />
          <span className="absolute -right-3 bottom-2 rounded-full bg-primary px-1 text-[10px] text-white">
            {props.attachmentCount}
          </span>
        </div>
      )}
    </button>
  );
}
