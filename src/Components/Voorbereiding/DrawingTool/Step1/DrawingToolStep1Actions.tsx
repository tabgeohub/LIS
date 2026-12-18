import ClearButton from "./ClearButton";
import ConfirmButton from "./ConfirmButton";
import type { useDrawingToolStep1Model } from "./useDrawingToolStep1Model";

export function DrawingToolStep1Actions({
  model,
}: {
  model: ReturnType<typeof useDrawingToolStep1Model>;
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white p-2">
      <ClearButton onClear={model.handleClear} hasGraphics={model.hasGraphics} />
      <ConfirmButton
        graphicsLayer={model.graphicsLayer}
        hasGraphics={model.hasGraphics}
      />
      <button
        type="button"
        onClick={model.handleCancel}
        className="quiet-button !px-2"
      >
        {model.content.common.annuleren}
      </button>
    </div>
  );
}
