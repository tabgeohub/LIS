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
    <div className="px-3 py-2 transition-colors duration-theme hover:bg-primary-muted">
      <div className="flex items-start gap-2">
        <FaMapPin className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-text">
            {point.omschrijving || `Punt ${point.id}`}
          </p>
          <p className="break-words text-[10px] text-text-muted">
            <span className="text-text-disabled">Vluchtnummer : </span>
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
