import dayjs from "dayjs";
import "dayjs/locale/nl";
import { FiCalendar, FiCheck } from "react-icons/fi";
import { LuWaypoints } from "react-icons/lu";
import { TbCancel, TbRoute } from "react-icons/tb";
import { FaLock } from "react-icons/fa6";
import { GoCheckCircleFill } from "react-icons/go";

type FlightPlanSummaryData = {
  vluchtnummer?: string;
  omschrijving?: string;
  hoofdthema?: string;
  aanvullende?: string;
  datum?: string | null;
  status?: string;
};

const defaultLabels = {
  description: "Omschrijving",
  theme: "Doel en hoofdthema",
  additional: "Aanvullende informatie",
  inspectionDate: "Inspectiedatum",
};

export default function FlightPlanSummary({
  plan,
  labels = defaultLabels,
  count,
  showStatus = false,
}: {
  plan: FlightPlanSummaryData;
  labels?: typeof defaultLabels;
  count?: number;
  showStatus?: boolean;
}) {
  const date = plan.datum ? dayjs(plan.datum).locale("nl") : null;
  const theme = plan.hoofdthema?.trim();
  const description = plan.omschrijving?.trim();
  const extra = plan.aanvullende?.trim();
  const status = showStatus && plan.status;

  return (
    <span className="flex min-w-0 flex-1 flex-col gap-1.5 text-left [overflow-wrap:anywhere]">
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="flex min-w-0 flex-[1_1_8rem] items-center gap-2">
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-blue-50 text-primary group-aria-pressed:bg-primary group-aria-pressed:text-white">
            <TbRoute size={18} className="group-aria-pressed:hidden" />
            <FiCheck size={17} className="hidden group-aria-pressed:block" />
          </span>
          <span className="text-sm font-semibold leading-5 text-slate-900">
            {plan.vluchtnummer?.trim() || "Vluchtplan"}
          </span>
        </span>
        {date?.isValid() && (
          <time dateTime={date.format("YYYY-MM-DD")} className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-normal text-slate-500">
            <FiCalendar aria-hidden />
            <span className="sr-only">{labels.inspectionDate} </span>
            {date.format("D MMM YYYY").replace(".", "")}
          </time>
        )}
      </span>
      {description && (
        <span className="pl-9 text-[13px] font-normal leading-[18px] text-slate-500">
          <span className="sr-only">{labels.description} </span>{description}
        </span>
      )}
      {extra && (
        <span className="pl-9 text-xs font-normal leading-4 text-slate-500">
          <span className="sr-only">{labels.additional} </span>{extra}
        </span>
      )}
      <span className="flex flex-wrap items-center gap-2 pl-9 text-xs text-slate-600 empty:hidden">
        {theme && (
          <span className="max-w-full rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-800">
            <span className="sr-only">{labels.theme} </span>{theme}
          </span>
        )}
        {count != null && (
          <span className="ml-auto inline-flex items-center gap-1">
            <LuWaypoints aria-hidden />
            <span className="sr-only">Punten en geometrieën </span>{count}
          </span>
        )}
        {status === "in-progress" && <FaLock title="In uitvoering" className="ml-auto" />}
        {status === "finished" && <GoCheckCircleFill title="Afgerond" className="ml-auto text-green-700" />}
        {status === "canceled" && <TbCancel title="Geannuleerd" className="ml-auto text-red-700" />}
      </span>
    </span>
  );
}
