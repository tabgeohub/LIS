import Submit from "./Submit";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import RemovePoint from "./RemovePoint";
import { useContent } from "hooks/useContent";
import type { EditPointDetailFields } from "./editPointDetailFields";

export default function Buttons(fields: EditPointDetailFields) {
  const { setStep } = useViewPlanState();

  const content = useContent();

  return (
    <div className="mt-6 flex justify-end gap-x-1 px-2 text-[12px]">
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
