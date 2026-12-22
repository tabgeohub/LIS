import { FaMapPin } from "react-icons/fa";
import { FinishedPointType } from "Types/finished_plans";
import SelectedPlanRowActions from "./SelectedPlanRowActions";

export default function SelectedPlanPointRow({
  point,
  vluchtnummers,
  detailHref,
  onDropdownClick,
  accordionOpen,
}: {
  point: FinishedPointType;
  vluchtnummers: string[];
  detailHref: string;
  onDropdownClick?: () => void;
  accordionOpen?: boolean;
}) {
  return (
    <div className="p-3 transition-colors duration-theme hover:bg-shell-hover">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FaMapPin className="size-5" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-shell-text">
            {point.omschrijving || `Punt ${point.id}`}
          </p>
          <p className="break-words text-sm text-shell-label">
            <span>Vluchtnummer : </span>
            {vluchtnummers.join(" / ")}
          </p>
        </div>
        <SelectedPlanRowActions
          detailHref={detailHref}
          onDropdownClick={onDropdownClick}
          accordionOpen={accordionOpen}
        />
      </div>
    </div>
  );
}
