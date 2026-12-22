import { useContent } from "hooks/useContent";
import { useDeletePointState } from "../../state/useDeletePointState";

export default function StepYes({ setStep }: { setStep: (step: number) => void }) {
  const { setMainStep } = useDeletePointState();
  const { common } = useContent();
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
        <p role="status" className="rounded-lg border border-shell-border bg-white p-4 text-sm leading-6 text-shell-label">Deze optie is nog niet beschikbaar.</p>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-shell-border bg-white p-3">
        <button type="button" className="secondary-button mr-auto" onClick={() => setStep(1)}>{common.vorige}</button>
        <button type="button" className="quiet-button" onClick={() => setMainStep("main")}>{common.annuleren}</button>
      </div>
    </div>
  );
}
