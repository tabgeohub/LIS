import InputComp from "Components/Common/FormComponents/InputComp";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import FlightPlanStandardFields, {
  pickFlightPlanFormFields,
} from "Components/Common/FlightPlanForm/FlightPlanStandardFields";
import { useFlightPlanStandardSelectProps } from "Components/Common/FlightPlanForm/useFlightPlanStandardSelectProps";
import {
  duplicateFlightPlanCardClass,
  duplicateFlightPlanFieldGroups,
  duplicateFlightPlanHeadingClass,
} from "../DuplicateFlightPlan/duplicateFlightPlanChrome";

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
      stacked
      grouped={{
        cardClass: duplicateFlightPlanCardClass,
        headingClass: duplicateFlightPlanHeadingClass,
        groups: duplicateFlightPlanFieldGroups,
      }}
      geplandeVliegduurDisabled
      typeLuchtvaartuigDisabled
      header={
        section === "flight" ? (
          <>
            <InputComp
              label="Vluchtnummer"
              value={vluchtnummer}
              setValue={setVluchtnummer}
              required
              disabled
              stacked
            />
            <InputComp
              label="Aanmaker"
              value={selectedPlan ? String(selectedPlan.user_id) : ""}
              setValue={() => {}}
              required
              disabled
              stacked
            />
            <InputComp
              label="Aanmaakdatum"
              value={selectedPlan?.created_at?.split("T")[0] ?? ""}
              setValue={() => {}}
              required
              disabled
              stacked
            />
          </>
        ) : undefined
      }
    />
  );
}
