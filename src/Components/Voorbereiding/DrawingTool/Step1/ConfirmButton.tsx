import { TbCheck } from "react-icons/tb";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import { classNames } from "helpers/dom/classNames";
import Polyline from "@arcgis/core/geometry/Polyline";
import Polygon from "@arcgis/core/geometry/Polygon";
import { useDrawingStore } from "Components/Voorbereiding/DrawingTool/useDrawingStore";

interface ConfirmButtonProps {
  graphicsLayer: GraphicsLayer | null;
  hasGraphics: boolean;
}

export default function ConfirmButton({
  graphicsLayer,
  hasGraphics,
}: ConfirmButtonProps) {
  const { setStep, setGraphicsDrawn } = useDrawingStore();

  const handleConfirm = () => {
    if (!graphicsLayer) return;

    const graphics = graphicsLayer.graphics;
    const allPoints: Array<{ type: string; points: number[][] }> = [];

    graphics.forEach((graphic) => {
      const geometry = graphic.geometry;
      if (!geometry) return;

      if (geometry.type === "polyline") {
        const polyline = geometry as Polyline;
        polyline.paths.forEach((path) => {
          const points = path.map((coord) => [coord[0], coord[1]]);
          allPoints.push({
            type: "line",
            points: points,
          });
        });
      } else if (geometry.type === "polygon") {
        const polygon = geometry as Polygon;
        polygon.rings.forEach((ring) => {
          const points = ring.map((coord) => [coord[0], coord[1]]);
          allPoints.push({
            type: "polygon",
            points: points,
          });
        });
      }
    });

    setGraphicsDrawn(allPoints);
    setStep(2);
  };

  return (
    <button
      type="button"
      onClick={handleConfirm}
      disabled={!hasGraphics}
      className={classNames(
        "flex items-center justify-center gap-1.5 rounded-control px-3 py-2 text-xs font-semibold",
        "transition-colors duration-theme ease-theme",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        hasGraphics
          ? "cursor-pointer bg-primary text-white hover:bg-primary-hover"
          : "cursor-not-allowed bg-field-disabled text-text-disabled opacity-[0.45]"
      )}
      title={hasGraphics ? "Tekeningen opslaan" : "Geen tekeningen om op te slaan"}
    >
      <TbCheck className="h-3.5 w-3.5" />
      <span>Opslaan</span>
    </button>
  );
}
