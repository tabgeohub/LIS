import { useVluchtnummerExists } from "api-hooks/flightPlans";
import InputComp from "Components/Common/FormComponents/InputComp";
import { usePlanDuplicateState } from "../../../helpers/usePlanDuplicateState";
import { vluchtnummerRegex } from "@constants/vluchtnummerRegex";
import { useContent } from "hooks/useContent";
import { duplicateFlightPlanWarningClass } from "../duplicateFlightPlanChrome";

export default function Vluchtnummer() {
  const { vluchtnummer, setVluchtnummer } = usePlanDuplicateState();

  const { data: nbrVluchtNummer } = useVluchtnummerExists(vluchtnummer);

  const content = useContent();
  const formatInvalid = !vluchtnummerRegex.test(vluchtnummer);
  const alreadyUsed = Number(nbrVluchtNummer) > 0 && vluchtnummer !== "";

  return (
    <>
      <InputComp
        label="Vluchtnummer"
        value={vluchtnummer}
        setValue={setVluchtnummer}
        required={true}
        stacked
      />

      {(formatInvalid || alreadyUsed) && (
        <div className="flex flex-col items-start gap-1" role="alert">
          {formatInvalid && (
            <p className={duplicateFlightPlanWarningClass}>
              {content.voorbereiding.vluchtplanInformatie.duplicateStep.warning}
            </p>
          )}

          {alreadyUsed && (
            <p className={duplicateFlightPlanWarningClass}>
              {content.voorbereiding.vluchtplanInformatie.duplicateStep.warning2}
            </p>
          )}
        </div>
      )}
    </>
  );
}
