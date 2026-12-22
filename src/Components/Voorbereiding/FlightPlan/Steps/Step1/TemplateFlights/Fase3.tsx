/* eslint-disable react-hooks/exhaustive-deps */
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import usePointHover from "hooks/hover-click/usePointHover";
import useGeometryListHover from "hooks/hover-click/useGeometryListHover";
import useDrawYellowMarkers from "hooks/hover-click/useDrawYellowMarkers";
import useDrawYellowGeometries from "hooks/hover-click/useDrawYellowGeometries";
import { useContent } from "hooks/useContent";
import { useMapViewState } from "hooks/zustand/ui";
import FeatureCard from "../../../Common/FeatureCard";

function collectIds(options: {
  items: Array<{ id: number }> | null | undefined;
}): number[] {
  return options.items?.map((item) => item.id) || [];
}

function useTemplateFase3MapPreview(selectedTemplate: {
  points?: Array<{ id: number }>;
  geometries?: Array<{ id: number }>;
}) {
  const templatePoints = selectedTemplate?.points || [];
  const templateGeometries = selectedTemplate?.geometries || [];
  const pointIds = collectIds({ items: templatePoints });
  const geometryIds = collectIds({ items: templateGeometries });

  useDrawYellowMarkers({
    selectedPointIds: pointIds,
    points: templatePoints as never[],
  });
  useDrawYellowGeometries({
    selectedGeometryIds: geometryIds,
    geometries: [],
    allGeometries: templateGeometries as never[],
  });

  return { templatePoints, templateGeometries, pointIds, geometryIds };
}

export default function Fase3({
  setFase,
  selectedTemplate,
  handleSubmit,
}: {
  setFase: (value: number) => void;
  selectedTemplate: any;
  handleSubmit: (points: number[], geometries?: number[]) => void;
}) {
  const content = useContent();
  const { clearGraphics } = useMapViewState();
  const { handleHoveredPoint, handleRemoveHoverePoint } = usePointHover();
  const { handleHoveredGeometry, handleRemoveHoveredGeometry } =
    useGeometryListHover();
  const { templatePoints, templateGeometries, pointIds, geometryIds } =
    useTemplateFase3MapPreview(selectedTemplate);

  return (
    <ScrollButtonsLayout
      buttons={
        <>
          <button
            type="button"
            className="secondary-button mr-auto"
            onClick={() => {
              clearGraphics();
              setFase(2);
            }}
          >
            {content.common.vorige}
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={() => handleSubmit(pointIds, geometryIds)}
          >
            {content.common.opslaan}
          </button>
        </>
      }
      className="h-full"
    >
      <div className="flight-plan-list thin-scrollbar !gap-1.5 p-2">
        {templatePoints.map((point: any) => (
          <FeatureCard
            key={`point-${point.id}`}
            selectable={false}
            type="point"
            title={point.omschrijving}
            activity={point.activiteit}
            organization={point.organisatie}
            note={point.specifiek_letten_op}
            date={point.datum}
            repeat={Number(point.herhalen) === 1}
            onMouseEnter={() => handleHoveredPoint(point)}
            onMouseLeave={handleRemoveHoverePoint}
          />
        ))}
        {templateGeometries.map((geometry: any) => (
          <FeatureCard
            key={`geometry-${geometry.id}`}
            selectable={false}
            type={geometry.type === "polygon" ? "polygon" : "line"}
            title={geometry.omschrijving || `Geometrie ${geometry.id}`}
            activity={geometry.activiteit}
            organization={geometry.organisatie}
            note={geometry.specifiek_letten_op}
            repeat={Number(geometry.herhalen) === 1}
            onMouseEnter={() => handleHoveredGeometry(geometry)}
            onMouseLeave={handleRemoveHoveredGeometry}
          />
        ))}
      </div>
    </ScrollButtonsLayout>
  );
}
