import { TbCheck } from "react-icons/tb";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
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
      className="primary-button gap-1.5"
      title={hasGraphics ? "Tekeningen opslaan" : "Geen tekeningen om op te slaan"}
    >
      <TbCheck aria-hidden className="size-4" />
      Opslaan
    </button>
  );
}
