import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import { changePointFooterClass } from "./changePointChrome";

export default function Buttons({
  setAction,
  handleSubmit,
  canSubmit,
}: {
  setAction: (value: string) => void;
  handleSubmit: () => void;
  canSubmit: boolean;
}) {
  const { withLog, labels } = useWizardButtons("Second step - Change point");

  return (
    <div className={changePointFooterClass}>
      <button
        type="button"
        className="secondary-button !min-h-10"
        onClick={withLog("User clicked 'Previous' button", () =>
          setAction("form")
        )}
      >
        {labels.vorige}
      </button>
      <button
        type="button"
        className="primary-button !min-h-10 ml-auto"
        disabled={!canSubmit}
        onClick={handleSubmit}
      >
        {labels.volgende}
      </button>
    </div>
  );
}
