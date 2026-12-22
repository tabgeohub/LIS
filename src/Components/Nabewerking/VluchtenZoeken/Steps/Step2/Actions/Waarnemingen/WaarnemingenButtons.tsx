import { useContent } from "hooks/useContent";
import {
  useWaarnemingenButtonHandlers,
  type WaarnemingenButtonsProps,
} from "./useWaarnemingenButtonHandlers";

export function WaarnemingenButtons(props: WaarnemingenButtonsProps) {
  const content = useContent();
  const handlers = useWaarnemingenButtonHandlers(props);
  return (
    <>
      <button type="button" onClick={handlers.onPrev} className="secondary-button mr-auto">
        {content.common.vorige}
      </button>
      <button
        type="button"
        onClick={handlers.onNext}
        disabled={!props.canNext}
        className="primary-button"
      >
        {content.common.volgende}
      </button>
      <button type="button" onClick={handlers.onCancel} className="quiet-button">
        {content.common.annuleren}
      </button>
    </>
  );
}
