import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { ActionType } from "../..";
import Buttons from "./Buttons";
import FormElements from "./FormElements";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";

export default function EditFlight({
  setAction,
}: {
  setAction: (action: ActionType) => void;
}) {
  const { selectedPlan } = useFinishedPlansState();

  if (!selectedPlan) return null;

  return (
    <ScrollButtonsLayout className="observation-layout" buttons={<Buttons setAction={setAction} />}>
      <div className="space-y-3 p-3">
        <FormElements />
      </div>
    </ScrollButtonsLayout>
  );
}
