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

  return (
    <div
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      className={`flex items-start cursor-pointer gap-x-2 py-2 my-1 px-2 transition-all duration-300 ${
        props.isSelected
          ? "bg-gray-200 shadow-sm rounded"
          : "rounded shadow-sm hover:bg-primary-muted"
      }`}
      onClick={props.onItemClick}
    >
      <div className="flex items-center gap-x-2">
        {props.showCheckbox && (
          <input
            checked={props.isSelected}
            onClick={props.onCheckboxClick}
            type="checkbox"
            className="size-3 cursor-pointer"
            readOnly
          />
        )}
        <FaMapMarkedAlt className="size-6 text-primary" />
      </div>
      <div className="ml-6 flex min-w-0 flex-col break-words text-xs">
        <div className="text-sm font-medium">
          <p className="text-gray-800">{point.omschrijving}</p>
        </div>
        {details.map(([label, value]) => (
          <p className="text-slate-600" key={label}>
            {label} {value}
          </p>
        ))}
      </div>
    </div>
  );
}
