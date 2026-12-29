import { FaMapMarkedAlt } from "react-icons/fa";
import { PointItemViewProps } from "./pointItemTypes";

export default function DefaultPointItem(
  props: PointItemViewProps & { showCheckbox: boolean }
) {
  const { point } = props;
  const herhalenValue =
    point.herhalen === 1 || point.herhalen === "1" ? "Ja" : "Nee";
  const details = [
    ["Activiteit", props.activityLabel],
    ["Organisatie", props.organizationLabel],
    ["Letten op:", point.specifiek_letten_op],
    ["Aanmaakdatum:", point.datum],
    ["Herhalen:", herhalenValue],
  ];
  const title = point.omschrijving?.trim() || "Zonder naam";

  return (
    <div
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      data-selected={props.isSelected}
      className={`my-1 flex min-h-10 items-start gap-x-2 rounded-card border px-2 py-2 transition-colors duration-theme motion-reduce:transition-none ${
        props.isSelected
          ? "border-primary bg-shell-selected"
          : "border-shell-border bg-white hover:bg-shell-hover"
      }`}
    >
      <div className="flex items-center gap-x-2 pt-0.5">
        {props.showCheckbox && (
          <input
            checked={props.isSelected}
            onClick={props.onCheckboxClick}
            type="checkbox"
            className="checkboxClass"
            aria-label={title}
            readOnly
          />
        )}
        <FaMapMarkedAlt aria-hidden className="size-6 text-primary" />
      </div>
      <button
        type="button"
        onClick={props.onItemClick}
        aria-pressed={props.isSelected}
        className="min-w-0 flex-1 rounded-control text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="block text-sm font-medium text-shell-text">{title}</span>
        <span className="mt-1 flex min-w-0 flex-col break-words text-sm text-shell-label">
          {details.map(([label, value]) => (
            <span key={label}>
              {label} {value}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
