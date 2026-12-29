import { useVluchtnummerExists } from "api-hooks/flightPlans";
import { useFlightPlanState } from "Components/Voorbereiding/FlightPlan/useFlightPlanState";
import InputComp from "Components/Common/FormComponents/InputComp";
import { vluchtnummerRegex } from "@constants/vluchtnummerRegex";
import { useContent } from "hooks/useContent";
import { flightPlanCreateErrorClass } from "../../flightPlanCreateChrome";

export default function Vluchtnummer() {
  const { vluchtnummer, setVluchtnummer } = useFlightPlanState();

  const content = useContent();

  const { data: nbrVluchtNummer } = useVluchtnummerExists(vluchtnummer);

  return (
    <>
      <InputComp
        label={content.voorbereiding.vluchtAanmaken.step1.vluchtnummer}
        value={vluchtnummer}
        setValue={setVluchtnummer}
        required={true}
        stacked
      />

      <div className="flex flex-col items-end">
        {!vluchtnummerRegex.test(vluchtnummer) && (
          <p className={flightPlanCreateErrorClass}>
            {content.voorbereiding.vluchtAanmaken.step1.vluchtWarning1}
          </p>
        )}

        {Number(nbrVluchtNummer) > 0 && vluchtnummer !== "" && (
          <p className={flightPlanCreateErrorClass}>
            {content.voorbereiding.vluchtAanmaken.step1.vluchtWarning2}
          </p>
        )}
      </div>
    </>
  );
}
