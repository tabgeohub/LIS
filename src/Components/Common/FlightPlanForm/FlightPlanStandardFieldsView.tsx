import { ReactNode } from "react";
import InputComp from "Components/Common/FormComponents/InputComp";
import { InputCompNum } from "Components/Common/FormComponents/InputCompNum";
import SelectComp from "Components/Common/FormComponents/SelectComp";
import TextAreaComp from "Components/Common/FormComponents/TextAreaComp";
import {
  FlightPlanFormFieldSetters,
  FlightPlanFormFieldValues,
} from "hooks/zustand/shared/flightPlanFormFields";
import type { FlightPlanFieldLabels } from "Components/Common/FlightPlanForm/flightPlanStandardSelectProps";

type SelectOption = { label: string; value: string };

export type FlightPlanStandardFieldsProps = {
  fields: FlightPlanFormFieldValues & FlightPlanFormFieldSetters;
  labels: FlightPlanFieldLabels;
  pilootOptions: SelectOption[];
  typeLuchtvaartuigOptions: SelectOption[];
  waarnemerOptions?: SelectOption[];
  waarnemerDisabled?: boolean;
  datumDisabled?: boolean;
  geplandeVliegduurDisabled?: boolean;
  typeLuchtvaartuigDisabled?: boolean;
  omschrijvingAsTextArea?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  section?: "details" | "flight";
  stacked?: boolean;
  grouped?: {
    cardClass: string;
    headingClass: string;
    groups: readonly { title: string }[];
  };
};

export default function FlightPlanStandardFieldsView({
  fields,
  labels,
  pilootOptions,
  typeLuchtvaartuigOptions,
  waarnemerOptions,
  waarnemerDisabled = false,
  datumDisabled = false,
  geplandeVliegduurDisabled = false,
  typeLuchtvaartuigDisabled = false,
  omschrijvingAsTextArea = false,
  header,
  footer,
  className = "space-y-3",
  section,
  stacked = false,
  grouped,
}: FlightPlanStandardFieldsProps) {
  const waarnemerField =
    waarnemerOptions != null ? (
      <SelectComp
        label={labels.waarnemer}
        value={fields.waarnemer}
        setValue={fields.setWaarnemer}
        required
        options={waarnemerOptions}
        disabled={waarnemerDisabled}
        stacked={stacked}
      />
    ) : (
      <InputComp
        label={labels.waarnemer}
        value={fields.waarnemer}
        setValue={fields.setWaarnemer}
        required
        disabled={waarnemerDisabled}
        stacked={stacked}
      />
    );

  const omschrijvingField =
    omschrijvingAsTextArea ? (
      stacked ? (
        <TextAreaComp
          value={fields.omschrijving}
          setValue={fields.setOmschrijving}
          label={labels.omschrijving}
          stacked
        />
      ) : (
        <div className="grid grid-cols-6 gap-x-2 items-start">
          <TextAreaComp
            value={fields.omschrijving}
            setValue={fields.setOmschrijving}
            label={labels.omschrijving}
          />
        </div>
      )
    ) : (
      <InputComp
        label={labels.omschrijving}
        value={fields.omschrijving}
        setValue={fields.setOmschrijving}
        stacked={stacked}
      />
    );

  const descriptionDetails = (
    <>
      <InputComp
        label={labels.doelEnHoofdthema}
        value={fields.doelEnHoofdthema}
        setValue={fields.setDoelEnHoofdthema}
        stacked={stacked}
      />
      <InputComp
        label={labels.aanvullendeInfo}
        value={fields.aanvullendeInfo}
        setValue={fields.setAanvullendeInfo}
        stacked={stacked}
      />
    </>
  );

  const flightFields = (
    <>
      <SelectComp
        label={labels.piloot}
        value={fields.piloot}
        setValue={fields.setPiloot}
        options={pilootOptions}
        stacked={stacked}
      />

      {waarnemerField}

      <InputComp
        label={labels.datum}
        value={fields.datum}
        setValue={fields.setDatum}
        required
        type="date"
        disabled={datumDisabled}
        stacked={stacked}
      />

      {typeLuchtvaartuigDisabled ? (
        <InputComp
          label={labels.typeLuchtvaartuig}
          value={fields.typeLuchtvaartuig}
          setValue={() => {}}
          disabled
          stacked={stacked}
        />
      ) : (
        <SelectComp
          label={labels.typeLuchtvaartuig}
          value={fields.typeLuchtvaartuig}
          setValue={fields.setTypeLuchtvaartuig}
          options={typeLuchtvaartuigOptions}
          stacked={stacked}
        />
      )}

      <InputCompNum
        label={labels.aantalPassagiers}
        value={Number(fields.aantalPassagiers ?? 0)}
        setValue={fields.setAantalPassagiers}
        type="number"
        stacked={stacked}
      />
    </>
  );

  const durationField = (
    <InputComp
      label={labels.geplandeVliegduur}
      value={fields.geplandeVliegduur}
      setValue={fields.setGeplandeVliegduur}
      disabled={geplandeVliegduurDisabled}
      stacked={stacked}
    />
  );

  if (grouped) {
    const [planGroup, flightGroup, extraGroup] = grouped.groups;
    const showPlanGroup = section !== "flight" || header != null;
    const showFlightGroup = section !== "details";
    const showDescriptionDetails = section !== "flight";
    const showDuration = section !== "details";

    return (
      <div className={className}>
        {showPlanGroup && (
          <section className={grouped.cardClass}>
            <h3 className={grouped.headingClass}>{planGroup.title}</h3>
            {header}
            {section !== "flight" && omschrijvingField}
          </section>
        )}
        {showFlightGroup && (
          <section className={grouped.cardClass}>
            <h3 className={grouped.headingClass}>{flightGroup.title}</h3>
            {flightFields}
          </section>
        )}
        <section className={grouped.cardClass}>
          <h3 className={grouped.headingClass}>{extraGroup.title}</h3>
          {showDescriptionDetails && descriptionDetails}
          {showDuration && durationField}
        </section>
        {footer}
      </div>
    );
  }

  return (
    <div className={className}>
      {header}

      {section !== "flight" && omschrijvingField}

      {section === "details" && descriptionDetails}

      {section !== "details" && (
        <>
          {flightFields}

          {!section && descriptionDetails}

          {durationField}
        </>
      )}

      {footer}
    </div>
  );
}
