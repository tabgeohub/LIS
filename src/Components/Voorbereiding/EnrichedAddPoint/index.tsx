import Step1 from "./Steps/Step1";
import Step3 from "./Steps/Step3";
import { useEnrichedAddPointController } from "./useEnrichedAddPointController";
import { enrichedAddPointShellClass } from "./enrichedAddPointChrome";

export default function EnrichedAddPoint() {
  const { step, handleCancel, nearPoint } = useEnrichedAddPointController();

  return step === 3 ? (
    <div className={enrichedAddPointShellClass}>
      <Step3 handleCancel={handleCancel} />
    </div>
  ) : (
    <Step1 handleCancel={handleCancel} nearPoint={nearPoint} />
  );
}
