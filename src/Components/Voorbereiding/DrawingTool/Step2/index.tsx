import Form from "./Form";
import Buttons from "./Buttons";
import { useMapViewState } from "hooks/zustand/ui";
import { useTabState } from "hooks/zustand/ui";
import { useDrawingStore } from "Components/Voorbereiding/DrawingTool/useDrawingStore";
import { useDrawingToolStep2Lifecycle } from "../helpers/useDrawingToolLifecycle";
import {
  drawingToolStep2BodyClass,
  drawingToolStep2ShellClass,
} from "../drawingToolChrome";

export default function Step2() {
  const { mapView } = useMapViewState();
  const { selectedTab } = useTabState();
  const { step, clear } = useDrawingStore();

  useDrawingToolStep2Lifecycle({ mapView, selectedTab, step, clear });

  return (
    <div className={drawingToolStep2ShellClass}>
      <div className={drawingToolStep2BodyClass}>
        <Form />
      </div>
      <Buttons />
    </div>
  );
}
