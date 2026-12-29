import ClearButton from "./ClearButton";
import ConfirmButton from "./ConfirmButton";
import type { useDrawingToolStep1Model } from "./useDrawingToolStep1Model";
import { drawingToolStep1FooterClass } from "../drawingToolChrome";

export function DrawingToolStep1Actions({
  model,
}: {
  model: ReturnType<typeof useDrawingToolStep1Model>;
}) {
  return (
    <div className={drawingToolStep1FooterClass}>
      <div className="mr-auto">
        <ClearButton onClear={model.handleClear} hasGraphics={model.hasGraphics} />
      </div>
      <ConfirmButton
        graphicsLayer={model.graphicsLayer}
        hasGraphics={model.hasGraphics}
      />
      <button
        type="button"
        onClick={model.handleCancel}
        className="quiet-button"
      >
        {model.content.common.annuleren}
      </button>
    </div>
  );
}
