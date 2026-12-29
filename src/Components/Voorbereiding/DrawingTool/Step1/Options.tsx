import { TbLine, TbPolygon } from "react-icons/tb";
import SketchViewModel from "@arcgis/core/widgets/Sketch/SketchViewModel";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import { resetMapCursor } from "../helpers/drawingToolMapCleanup";
import MapView from "@arcgis/core/views/MapView";
import { classNames } from "helpers/dom/classNames";
import { destroySketchViewModel } from "../helpers/resetSketchSession";
import {
  attachSketchCreateHandler,
  geometryTypeForTool,
} from "../helpers/drawingToolSketch";
import {
  drawingToolTileClass,
  drawingToolTileIdleClass,
  drawingToolTileSelectedClass,
} from "../drawingToolChrome";

interface OptionsProps {
  setStatus: (status: "loading" | "ready" | "failed") => void;
  selectedTool: "line" | "polygon" | null;
  setSelectedTool: (tool: "line" | "polygon" | null) => void;
  graphicsLayer: GraphicsLayer | null;
  setGraphicsLayer: (layer: GraphicsLayer | null) => void;
  sketchViewModel: SketchViewModel | null;
  setSketchViewModel: (viewModel: SketchViewModel | null) => void;
  mapView: MapView | null;
}

function ensureGraphicsLayer(input: {
  mapView: MapView;
  graphicsLayer: GraphicsLayer | null;
  setGraphicsLayer: (layer: GraphicsLayer | null) => void;
}): GraphicsLayer {
  if (input.graphicsLayer) return input.graphicsLayer;
  if (!input.mapView.map) {
    throw new Error("Map is not available");
  }

  const layer = new GraphicsLayer({
    title: "Tekeninglaag",
    listMode: "hide",
  });
  input.mapView.map.add(layer);
  input.setGraphicsLayer(layer);
  return layer;
}

export default function Options({
  setStatus,
  selectedTool,
  setSelectedTool,
  graphicsLayer,
  setGraphicsLayer,
  sketchViewModel,
  setSketchViewModel,
  mapView,
}: OptionsProps) {
  const cleanup = () => {
    destroySketchViewModel({
      sketchViewModel,
      setSketchViewModel,
      mapView,
    });
  };


  async function startDrawingSession(tool: "line" | "polygon") {
    if (!mapView?.map) {
      setStatus("failed");
      return;
    }

    const layer = ensureGraphicsLayer({
      mapView,
      graphicsLayer,
      setGraphicsLayer,
    });
    const sketch = new SketchViewModel({
      view: mapView,
      layer,
      defaultCreateOptions: { mode: "click" },
    });

    setSketchViewModel(sketch);

    attachSketchCreateHandler(sketch, tool);
    sketch.on("create", (event) => {
      if (event.state === "complete" || event.state === "cancel") {
        setSelectedTool(null);
        resetMapCursor(mapView);
      }
    });

    const geometryType = geometryTypeForTool(tool);
    if (!geometryType) return;

    setStatus("loading");
    setSelectedTool(tool);
    try {
      await sketch.create(geometryType);
      if (sketch.destroyed) return;
      if (mapView.container) mapView.container.style.cursor = "crosshair";
      setStatus("ready");
    } catch {
      if (sketch.destroyed) return;
      setSelectedTool(null);
      setStatus("failed");
      resetMapCursor(mapView);
    }
  }

  function handleDrawingTool(tool: "line" | "polygon") {
    if (selectedTool === tool) {
      cleanup();
      setSelectedTool(null);
      return;
    }

    cleanup();
    void startDrawingSession(tool);
  }

  const tools = [
    { id: "line", label: "Lijn", icon: TbLine },
    { id: "polygon", label: "Veelhoek", icon: TbPolygon },
  ] as const;

  return (
    <div
      role="group"
      aria-labelledby="drawing-shape-label"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,112px),1fr))] gap-2"
    >
      {tools.map(({ id, label, icon: Icon }) => {
        const selected = selectedTool === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={selected}
            onClick={() => handleDrawingTool(id)}
            className={classNames(
              drawingToolTileClass,
              selected ? drawingToolTileSelectedClass : drawingToolTileIdleClass
            )}
          >
            <Icon aria-hidden className="size-5 shrink-0 text-primary" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
