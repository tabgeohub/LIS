import { useDuplicateOmschrijvingCount } from "api-hooks/points";
import InputComp from "Components/Common/FormComponents/InputComp";
import { useContent } from "hooks/useContent";
import { enrichedAddPointErrorClass } from "../../enrichedAddPointChrome";

export default function Omschrijving({
  omschrijving,
  setOmschrijving,
}: {
  omschrijving: string;
  setOmschrijving: (value: string) => void;
}) {
  const content = useContent();

  const { data: nbrOmschrijving } = useDuplicateOmschrijvingCount(omschrijving);

  return (
    <>
      <InputComp
        label={content.voorbereiding.aandachtspuntAanmaken.step2.omschrijving}
        value={omschrijving}
        setValue={setOmschrijving}
        required={true}
        stacked
      />

      {Number(nbrOmschrijving) > 0 && omschrijving !== "" && (
        <p role="alert" className={enrichedAddPointErrorClass}>
          {
            content.voorbereiding.aandachtspuntAanmaken.step3
              .omschrijvingWarning
          }
        </p>
      )}
    </>
  );
}
