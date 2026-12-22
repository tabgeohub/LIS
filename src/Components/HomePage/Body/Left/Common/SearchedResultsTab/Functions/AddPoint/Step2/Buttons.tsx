import { EnrichedPointType, FlightPlanType } from "Types";
import { useUpdateData } from "api-hooks/mutations";
import WizardButtonBar from "Components/Common/Wizard/WizardButtonBar";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";

export default function Buttons({
  setStep,
  setFase,
  selectedPlan,
  pointsData,
}: {
  setStep: (value: number) => void;
  setFase: (value: string) => void;
  selectedPlan: FlightPlanType | undefined;
  pointsData: EnrichedPointType[];
}) {
  const { labels } = useWizardButtons("Searched results - Add point");
  const { update, loading, error } = useUpdateData(`/flightPlans/vluchtplans/points`);

  function handleSubmit() {
    if (!selectedPlan || !pointsData.length || loading) return;
    const selectedIds = selectedPlan.points?.map((p) => p.id) || [];
    const dataIds = pointsData.map((p) => p.id);
    const mergedIds = Array.from(new Set([...selectedIds, ...dataIds]));

    update({
      data: { points: mergedIds, id: selectedPlan.id },
      onSuccess: () => {
        setStep(1);
        setFase("all");
      },
    });
  }

  return (
    <div className="shrink-0 border-t border-shell-border bg-white p-3">
    {error && <p role="alert" className="mb-2 text-sm text-red-700">{error}</p>}
    <WizardButtonBar
      className="flex flex-wrap justify-end gap-2"
      buttons={[
        { label: labels.toevoegen, onClick: handleSubmit, disabled: !selectedPlan || !pointsData.length || loading },
        { label: labels.annuleren, onClick: () => setFase("all") },
      ]}
    />
    </div>
  );
}
