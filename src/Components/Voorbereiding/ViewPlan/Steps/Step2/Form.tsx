import InputComp from "Components/Common/FormComponents/InputComp";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import FlightPlanStandardFields, {
  pickFlightPlanFormFields,
} from "Components/Common/FlightPlanForm/FlightPlanStandardFields";
import { useFlightPlanStandardSelectProps } from "Components/Common/FlightPlanForm/useFlightPlanStandardSelectProps";

export default function Form({
  vluchtnummer,
  setVluchtnummer,
  section,
}: {
  vluchtnummer: string;
  setVluchtnummer: (value: string) => void;
  section: "details" | "flight";
}) {
  const selectProps = useFlightPlanStandardSelectProps({
    typeLuchtvaartuigOptions: [],
  });
  const viewPlanState = useViewPlanState();
  const fields = pickFlightPlanFormFields(viewPlanState);
  const { selectedPlan } = viewPlanState;

  return (
    <FlightPlanStandardFields
      fields={fields}
      {...selectProps}
      section={section}
      className="space-y-3 [&>div]:flex [&>div]:flex-col [&>div]:items-stretch [&>div]:gap-1 [&>div>p]:text-xs [&>div>p]:font-medium [&_.react-datepicker-wrapper]:w-full"
      geplandeVliegduurDisabled
      typeLuchtvaartuigDisabled
      header={
        section === "flight" ? <>
          <InputComp
            label="Vluchtnummer"
            value={vluchtnummer}
            setValue={setVluchtnummer}
            required
            disabled
          />
          <InputComp
            label="Aanmaker"
            value={selectedPlan ? String(selectedPlan.user_id) : ""}
            setValue={() => {}}
            required
            disabled
          />
          <InputComp
            label="Aanmaaldatum"
            value={selectedPlan?.created_at?.split("T")[0] ?? ""}
            setValue={() => {}}
            required
            disabled
          />
        </> : undefined
      }
    />
  );
}
