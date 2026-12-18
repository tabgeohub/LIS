import { useState } from "react";
import Options from "./Options";
import Text from "./Text";
import { useDrawingToolStep1Model } from "./useDrawingToolStep1Model";
import { DrawingToolStep1Actions } from "./DrawingToolStep1Actions";
import { DrawingToolStep1Header } from "./DrawingToolStep1Header";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

const TOOL_HELP =
  "Selecteer een type tekenhulpmiddel om vormen op de kaart te maken.";
const DRAW_HELP =
  "Klik op de kaart om te tekenen. Klik opnieuw op de knop om te annuleren.";
const FINISH_HELP = "Dubbelklik om het tekenen te voltooien.";

export default function Step1() {
  const model = useDrawingToolStep1Model();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("ready");
  usePanelHelp(
    model.selectedTool ? [TOOL_HELP, DRAW_HELP, FINISH_HELP] : TOOL_HELP
  );
  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-3">
        <DrawingToolStep1Header />
        <Options
          selectedTool={model.selectedTool}
          setSelectedTool={model.setSelectedTool}
          graphicsLayer={model.graphicsLayer}
          setGraphicsLayer={model.setGraphicsLayer}
          sketchViewModel={model.sketchViewModel}
          setSketchViewModel={model.setSketchViewModel}
          mapView={model.mapView}
          setStatus={setStatus}
        />
        <Text selectedTool={model.selectedTool} hasGraphics={model.hasGraphics} status={status} />
      </div>
      <DrawingToolStep1Actions model={model} />
    </div>
  );
}
