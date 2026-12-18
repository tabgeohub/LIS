import { useContent } from "hooks/useContent";
import { FiPlus, FiCopy, FiList } from "react-icons/fi";

export default function PointsAdding({ setStep }: { setStep: (step: number) => void }) {
  const content = useContent();
  const actions = content.voorbereiding.step2.actions;
  const options = [
    { step: 4, label: actions.createNewPoint.label, icon: FiPlus },
    { step: 6, label: content.voorbereiding.addPointsFromPlan.cta, icon: FiCopy },
    { step: 7, label: actions.addToPlan.label, icon: FiList },
  ];
  return (
    <section className="space-y-2 border-t border-border px-3 py-3">
      <h3 className="text-sm font-semibold text-slate-800">Onderdelen toevoegen</h3>
      {options.map(({ step, label, icon: Icon }) => (
        <button key={step} type="button" onClick={() => setStep(step)}
          className="quiet-button flex w-full items-center justify-start gap-2 text-left">
          <Icon aria-hidden className="shrink-0 text-primary" />
          <span>{label}</span>
        </button>
      ))}
    </section>
  );
}
