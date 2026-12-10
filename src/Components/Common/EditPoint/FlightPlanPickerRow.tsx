import dayjs from "dayjs";
import { FaCheckCircle } from "react-icons/fa";
import { FlightPlanType } from "Types";

dayjs.locale("nl");

export function FlightPlanPickerRow(input: {
  plan: FlightPlanType;
  selected: boolean;
  onSelect: () => void;
  showFinishedBadge: boolean;
  additionalInfoLabel: string;
}) {
  return (
    <div
      onClick={input.onSelect}
      className={`relative cursor-pointer px-5 py-1 text-[14px] transition-colors duration-theme ${
        input.selected
          ? "border-l-2 border-primary bg-primary/10"
          : "hover:bg-primary-muted"
      }`}
    >
      {input.showFinishedBadge && input.plan.is_finished && (
        <FaCheckCircle className="absolute top-1 right-1 text-green-500 text-lg" />
      )}

      <div className="flex gap-x-2 items-center font-medium">
        <p>vluchtplan: </p>
        <p>{input.plan.vluchtnummer}</p>
      </div>

      <div className="flex items-center gap-x-2 text-text-muted">
        <p>datum: </p>
        <p className="capitalize">
          {dayjs(input.plan.datum).format("DD MMM YYYY")}
        </p>
      </div>

      <div className="flex items-center gap-x-2 text-text-muted">
        <p>{input.additionalInfoLabel}: </p>
        <p>{input.plan.aanvullende}</p>
      </div>
    </div>
  );
}
