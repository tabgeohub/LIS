import InputComp from "Components/Common/FormComponents/InputComp";
import { useContent } from "hooks/useContent";
import { useGetFlightTimesDistance } from "Components/HomePage/hooks/map/useGetFlightTimesDistance";
import { usePopulateFlightPlanFormEffect } from "Components/HomePage/hooks/flightPlan/usePopulateFlightPlanFormEffect";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import FlightPlanStandardFields, {
  pickFlightPlanFormFields,
} from "Components/Common/FlightPlanForm/FlightPlanStandardFields";
import { useFlightPlanFormSelectOptions } from "Components/Common/FlightPlanForm/useFlightPlanFormSelectOptions";
import { nabewerkingVluchtenZoekenFieldLabels } from "Components/HomePage/hooks/flightPlan/flightPlanFormLabels";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";

export default function FormElements() {
  const { pilootOptions, typeLuchtvaartuigOptions } =
    useFlightPlanFormSelectOptions();
  const store = useFinishedPlansState();
  const fields = pickFlightPlanFormFields(store);
  const content = useContent();

  usePopulateFlightPlanFormEffect(store.selectedPlan, fields);

  const { beginTime, endTime, durationSeconds } =
    useGetFlightTimesDistance({ flightPlan: store.selectedPlan });

  const durationLabel = `${String(durationSeconds! / 60).padStart(2, "0")}:${String(
    durationSeconds! % 60
  ).padStart(2, "0")}`;

  const labels = content.nabewerking.vluchtenZoeken.step2.labels;

  return (
    <>
      {store.selectedPlan && (
        <div className="flight-plan-card p-3">
          <FlightPlanSummary
            plan={{
              ...store.selectedPlan,
              omschrijving: "",
              hoofdthema: "",
              aanvullende: "",
            }}
          />
        </div>
      )}
      <section className="space-y-3 rounded-lg border border-border bg-white p-3">
        <h3 className="text-sm font-semibold text-shell-text">Vluchtgegevens</h3>
        <FlightPlanStandardFields
          fields={fields}
          labels={nabewerkingVluchtenZoekenFieldLabels(content)}
          pilootOptions={pilootOptions}
          typeLuchtvaartuigOptions={typeLuchtvaartuigOptions}
          section="flight"
          waarnemerDisabled
          datumDisabled
          geplandeVliegduurDisabled
          className="space-y-3 [&>div]:flex [&>div]:flex-col [&>div]:items-stretch [&>div]:gap-1 [&_.react-datepicker-wrapper]:w-full"
        />
      </section>
      <section className="space-y-3 rounded-lg border border-border bg-white p-3">
        <h3 className="text-sm font-semibold text-shell-text">Aanvullende gegevens</h3>
      <FlightPlanStandardFields
        fields={fields}
        labels={nabewerkingVluchtenZoekenFieldLabels(content)}
        pilootOptions={pilootOptions}
        typeLuchtvaartuigOptions={typeLuchtvaartuigOptions}
        section="details"
        omschrijvingAsTextArea
        className="space-y-3 [&>div]:flex [&>div]:flex-col [&>div]:items-stretch [&>div]:gap-1 [&_textarea]:!w-full"
      />
      </section>
      <section className="space-y-3 rounded-lg border border-border bg-white p-3">
      <h3 className="text-sm font-semibold text-shell-text">Uitvoering</h3>
      <div className="space-y-3 [&>div]:flex [&>div]:flex-col [&>div]:items-stretch [&>div]:gap-1">
      <InputComp
        label={labels.begintijdEnDatum}
        value={String(beginTime)}
        setValue={() => {}}
        disabled
      />
      <InputComp
        label={labels.eindtijdEnDatum}
        value={String(endTime)}
        setValue={() => {}}
        disabled
      />

      <InputComp
        label={labels.werkelijkeVliegduur}
        value={durationLabel}
        setValue={() => {}}
        disabled
      />

      <InputComp
        label={labels.status}
        value={store.selectedPlan?.status!}
        setValue={() => {}}
        disabled
      />
      </div>
      </section>
    </>
  );
}
