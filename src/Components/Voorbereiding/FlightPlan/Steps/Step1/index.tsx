import { useFlightPlanState } from "Components/Voorbereiding/FlightPlan/useFlightPlanState";
import Vluchtnummer from "./Vluchtnummer";
import Buttons from "./Buttons";
import { useContent } from "hooks/useContent";
import FlightPlanStandardFields, {
  pickFlightPlanFormFields,
} from "Components/Common/FlightPlanForm/FlightPlanStandardFields";
import { useFlightPlanFormSelectOptions } from "Components/Common/FlightPlanForm/useFlightPlanFormSelectOptions";
import { voorbereidingVluchtAanmakenFieldLabels } from "Components/HomePage/hooks/flightPlan/flightPlanFormLabels";
import {
  flightPlanCreateBodyClass,
  flightPlanCreateFooterClass,
  flightPlanCreateShellClass,
} from "../../flightPlanCreateChrome";

export default function Step1() {
  const { pilootOptions, waarnemerOptions, typeLuchtvaartuigOptions } =
    useFlightPlanFormSelectOptions();
  const fields = pickFlightPlanFormFields(useFlightPlanState());
  const content = useContent();

  return (
    <div className={flightPlanCreateShellClass}>
      <div className={flightPlanCreateBodyClass}>
        <FlightPlanStandardFields
          className="space-y-3"
          stacked
          fields={fields}
          labels={voorbereidingVluchtAanmakenFieldLabels(content)}
          pilootOptions={pilootOptions}
          waarnemerOptions={waarnemerOptions}
          typeLuchtvaartuigOptions={typeLuchtvaartuigOptions}
          header={<Vluchtnummer />}
        />
      </div>
      <div className={flightPlanCreateFooterClass}>
        <Buttons />
      </div>
    </div>
  );
}
