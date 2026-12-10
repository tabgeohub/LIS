import dayjs from "dayjs";
import { ReactNode } from "react";
import { FaMapMarkedAlt } from "react-icons/fa";

type FlightPlanSummaryData = {
  vluchtnummer?: string;
  omschrijving?: string;
  hoofdthema?: string;
  aanvullende?: string;
  datum: string;
};

type FlightPlanSummaryLabels = {
  description: string;
  theme: string;
  additional: string;
  inspectionDate: string;
};

const defaultLabels: FlightPlanSummaryLabels = {
  description: "Omschrijving",
  theme: "Doel en hoofdthema",
  additional: "Aanvullende informatie",
  inspectionDate: "Inspectiedatum",
};

export default function FlightPlanSummary({
  plan,
  labels = defaultLabels,
  trailing,
  dateFormat = "YYYY-MM-DD",
}: {
  plan: FlightPlanSummaryData;
  labels?: FlightPlanSummaryLabels;
  trailing?: ReactNode;
  dateFormat?: string;
}) {
  return (
    <>
      <div className="flex items-center gap-x-2">
        <FaMapMarkedAlt className="size-6 shrink-0 text-primary" aria-hidden />
        <p className="text-[12px] font-semibold text-text">{plan.vluchtnummer}</p>
      </div>
      <div className="mt-lis-row space-y-0.5 text-[10px] leading-snug text-text-muted">
        <p>
          {labels.description}: {plan.omschrijving}
        </p>
        <p>
          {labels.theme}: {plan.hoofdthema}
        </p>
        <p>
          {labels.additional}: {plan.aanvullende}
        </p>
        <p>
          {labels.inspectionDate}: {dayjs(plan.datum).format(dateFormat)}
        </p>
      </div>
      {trailing}
    </>
  );
}
