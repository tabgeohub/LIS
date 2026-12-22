import Buttons from "./Buttons";
import Form from "./Form";
import {
  duplicateFlightPlanBodyClass,
  duplicateFlightPlanFooterClass,
  duplicateFlightPlanShellClass,
} from "../duplicateFlightPlanChrome";

export default function Step2({
  handleCancel,
  refetch,
}: {
  handleCancel: () => void;
  refetch: () => void;
}) {
  return (
    <div className={duplicateFlightPlanShellClass}>
      <div className={duplicateFlightPlanBodyClass}>
        <Form />
      </div>
      <div className={duplicateFlightPlanFooterClass}>
        <Buttons refetch={refetch} handleCancel={handleCancel} />
      </div>
    </div>
  );
}
