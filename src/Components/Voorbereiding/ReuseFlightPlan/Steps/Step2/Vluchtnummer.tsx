import InputComp from "Components/Common/FormComponents/InputComp";
import { vluchtnummerRegex } from "@constants/vluchtnummerRegex";
import { useReuseFlightPlan } from "Components/Voorbereiding/ReuseFlightPlan/useReuseFlightPlan";
import { useVluchtnummerExists } from "api-hooks/flightPlans";
import { reuseFlightPlanErrorClass } from "../../reuseFlightPlanChrome";

export default function Vluchtnummer() {
  const { vluchtnummer, setVluchtnummer } = useReuseFlightPlan();

  const { data: nbrVluchtNummer } = useVluchtnummerExists(vluchtnummer);

  return (
    <>
      <InputComp
        label="Vluchtnummer"
        value={vluchtnummer}
        setValue={setVluchtnummer}
        required={true}
        stacked
      />

      <div className="flex flex-col items-end">
        {!vluchtnummerRegex.test(vluchtnummer) && (
          <p className={reuseFlightPlanErrorClass}>
            Vluchtnummer moet bestaan uit letters en cijfers
          </p>
        )}

        {Number(nbrVluchtNummer) > 0 && vluchtnummer !== "" && (
          <p className={reuseFlightPlanErrorClass}>Vluchtnummer al in gebruik</p>
        )}
      </div>
    </>
  );
}
