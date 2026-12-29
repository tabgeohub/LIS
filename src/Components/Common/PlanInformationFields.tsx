import dayjs from "dayjs";
import type { FlightPlanType } from "Types";
import InputComp from "Components/Common/FormComponents/InputComp";

export default function PlanInformationFields({
  plan,
  urgentValue,
}: {
  plan: FlightPlanType;
  urgentValue: string;
}) {
  return (
    <>
      <InputComp stacked disabled value={plan.vluchtnummer} label="Vluchtnummer" />
      <InputComp
        stacked
        disabled
        value={dayjs(plan.datum).format("DD MMM YYYY")}
        label="Datum"
      />
      <InputComp stacked disabled value={plan.waarnemer} label="Waarnemer" />
      <InputComp stacked disabled value="" label="E-mailadres" />
      <InputComp
        stacked
        disabled
        value={plan.aanvullende}
        label="Aanvullende info"
      />
      <InputComp stacked disabled value={urgentValue} label="Spoedrapport" />
    </>
  );
}
