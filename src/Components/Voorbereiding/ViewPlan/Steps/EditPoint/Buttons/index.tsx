import Submit from "./Submit";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import RemovePoint from "./RemovePoint";
import { useContent } from "hooks/useContent";
import type { EditPointDetailFields } from "./editPointDetailFields";
import { viewPlanEditFooterClass } from "../../../viewPlanChrome";

export default function Buttons(fields: EditPointDetailFields) {
  const { setStep } = useViewPlanState();

  const content = useContent();

  return (
    <div className={viewPlanEditFooterClass}>
      <button
        type="button"
        onClick={() => setStep(2)}
        className="secondary-button mr-auto"
      >
        {content.common.vorige}
      </button>

      <Submit {...fields} />

      <RemovePoint />
    </div>
  );
}
