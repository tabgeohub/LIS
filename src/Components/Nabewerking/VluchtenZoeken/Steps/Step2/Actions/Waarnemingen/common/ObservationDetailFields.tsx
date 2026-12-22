import type { ReactNode } from "react";
import InputComp from "Components/Common/FormComponents/InputComp";
import TextAreaComp from "Components/Common/FormComponents/TextAreaComp";
import { useContent } from "hooks/useContent";
import {
  observationDetailCardClass,
  observationDetailHeadingClass,
  observationDetailLabelClass,
  observationDetailValueClass,
} from "../EditPointDetails/observationEditChrome";

type ObservationDetailFieldsProps = {
  vluchtnummer: string;
  datumDisplay: string;
  finishedAtDisplay?: string;
  waarnemer: string;
  email: string;
  setEmail: (value: string) => void;
  comment: string;
  setComment: (value: string) => void;
  spoedEmail?: string | null;
  showSpoed: boolean;
  leadingFields?: ReactNode;
  stacked?: boolean;
};

/** Shared label/value row for read-only observation details. */
export function ObservationReadOnlyField({
  label,
  value,
  stacked = false,
}: {
  label: string;
  value: string;
  stacked?: boolean;
}) {
  if (stacked) {
    return (
      <div className="min-w-0 space-y-1">
        <dt className={observationDetailLabelClass}>{label}</dt>
        <dd className={observationDetailValueClass}>{value || "-"}</dd>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-6 items-start gap-x-2">
      <dt className="labelClass col-span-2">{label}</dt>
      <dd className="col-span-4 break-words text-sm font-medium text-shell-text">
        {value || "-"}
      </dd>
    </div>
  );
}

/** Shared read-only / editable observation fields for point + geometry edit forms. */
export function ObservationDetailFields(props: ObservationDetailFieldsProps) {
  const content = useContent();
  const labels =
    content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails
      .labels;

  const readOnlyFields = [
    { label: labels.vluchtplan, value: props.vluchtnummer },
    { label: labels.datum, value: props.datumDisplay },
    ...(props.finishedAtDisplay
      ? [{ label: labels.afgerondOp, value: props.finishedAtDisplay }]
      : []),
    { label: labels.waarnemer, value: props.waarnemer },
    { label: labels.status, value: "Finished" },
    ...(props.showSpoed
      ? [{ label: labels.spoedrapport, value: String(props.spoedEmail ?? "") }]
      : []),
  ];

  const stacked = Boolean(props.stacked);
  const cardClass = stacked
    ? observationDetailCardClass
    : "space-y-3 rounded-control border border-border bg-white p-3";
  const headingClass = stacked
    ? observationDetailHeadingClass
    : "text-sm font-semibold text-shell-text";

  return (
    <div className={stacked ? "space-y-3" : "space-y-3 p-3"}>
      <section className={cardClass}>
        {props.leadingFields}
        <h3 className={headingClass}>Vluchtgegevens</h3>
        <dl className="space-y-3">
          {readOnlyFields.map((field) => (
            <ObservationReadOnlyField
              key={field.label}
              label={field.label}
              value={field.value}
              stacked={stacked}
            />
          ))}
        </dl>
      </section>
      <section className={cardClass}>
        <h3 className={headingClass}>Waarneming</h3>
        <InputComp
          value={props.email}
          label={labels.emailadres}
          setValue={props.setEmail}
          stacked={stacked}
        />
        <TextAreaComp
          value={props.comment}
          label={labels.aanvullendeInfo}
          setValue={props.setComment}
          stacked={stacked}
        />
      </section>
    </div>
  );
}
