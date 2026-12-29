import dayjs from "dayjs";
import "dayjs/locale/nl";
import { FiCalendar, FiCheck } from "react-icons/fi";
import { LuWaypoints } from "react-icons/lu";
import { TbCancel, TbCircleOff, TbRoute } from "react-icons/tb";
import { FaLock } from "react-icons/fa6";
import { GoCheckCircleFill } from "react-icons/go";
import {
  flightPlanSummaryBodyClass,
  flightPlanSummaryClass,
  flightPlanSummaryCountClass,
  flightPlanSummaryDateClass,
  flightPlanSummaryHeaderClass,
  flightPlanSummaryIconClass,
  flightPlanSummaryIconRowClass,
  flightPlanSummaryMetaRowClass,
  flightPlanSummaryTagClass,
  flightPlanSummaryTitleClass,
  flightPlanSummaryTitleRowClass,
} from "./flightPlanSummaryChrome";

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
    <span className={flightPlanSummaryClass}>
      <span className={flightPlanSummaryIconRowClass}>
        <span aria-hidden="true" className={flightPlanSummaryIconClass}>
          <TbRoute size={18} className="group-aria-pressed:hidden" />
          <FiCheck size={17} className="hidden group-aria-pressed:block" />
        </span>
        <span className={flightPlanSummaryTitleRowClass}>
          <span className={flightPlanSummaryHeaderClass}>
            <span className={flightPlanSummaryTitleClass}>
              {plan.vluchtnummer?.trim() || "Vluchtplan"}
            </span>
            {date?.isValid() && (
              <time
                dateTime={date.format("YYYY-MM-DD")}
                className={flightPlanSummaryDateClass}
              >
                <FiCalendar aria-hidden />
                <span className="sr-only">{labels.inspectionDate} </span>
                {date.format("D MMM YYYY").replace(".", "")}
              </time>
            )}
          </span>
          {description && (
            <span className={flightPlanSummaryBodyClass}>
              <span className="sr-only">{labels.description} </span>
              {description}
            </span>
          )}
          {extra && (
            <span className={flightPlanSummaryBodyClass}>
              <span className="sr-only">{labels.additional} </span>
              {extra}
            </span>
          )}
          <span className={flightPlanSummaryMetaRowClass}>
            {theme && (
              <span className={flightPlanSummaryTagClass}>
                <span className="sr-only">{labels.theme} </span>
                {theme}
              </span>
            )}
            {count != null && (
              <span className={flightPlanSummaryCountClass}>
                <LuWaypoints aria-hidden />
                <span className="sr-only">Punten en geometrieën </span>
                {count}
              </span>
            )}
            {status === "in-progress" && (
              <FaLock title="In uitvoering" className="ml-auto" />
            )}
            {status === "finished" && (
              <GoCheckCircleFill title="Afgerond" className="ml-auto text-green-700" />
            )}
            {status === "didnt-happen" && (
              <TbCircleOff title="Afgesloten zonder inspectie" className="ml-auto text-shell-label" />
            )}
            {status === "canceled" && (
              <TbCancel title="Geannuleerd" className="ml-auto text-red-700" />
            )}
          </span>
        </span>
      </span>
    </span>
  );
}
