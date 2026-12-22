/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useCreateReportState } from "Components/Nabewerking/CreateReport/state/useCreateReportState";
import { usePointsStore } from "hooks/features";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useSingleFinishedPlan } from "api-hooks/finishedPlans";
import useDrawYellowMarkers from "hooks/hover-click/useDrawYellowMarkers";
import { useRenderPoints } from "./hooks/useRenderPoints";
import { useRenderGeometries } from "./hooks/useRenderGeometries";
import Points from "./Points";
import Geometries from "./Geometries";
import { filterPointsForPlan } from "hooks/filters/filterPlanPoints";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";

export default function Step2() {
  const {
    selectedPlan,
    selectedPoints,
    setSelectedPoints,
    selectedGeometries,
    setSelectedGeometries,
    setSelectedPlan,
  } = useCreateReportState();

  const { points, setPoints } = usePointsStore();

  const { data: finishedPlan } = useSingleFinishedPlan(selectedPlan?.id);

  // Filter points to only show plan points
  useEffect(() => {
    setPoints(filterPointsForPlan(points, selectedPlan));
  }, []);

  // Render points on map
  useRenderPoints(selectedPlan, selectedPoints);

  // Render geometries on map
  useRenderGeometries(selectedPlan, selectedGeometries);

  // Draw yellow markers for selected points
  useDrawYellowMarkers({
    selectedPointIds: selectedPoints,
    points: selectedPlan?.points_data || [],
  });

  // Update selected plan when finished plan data is loaded
  useEffect(() => {
    if (!finishedPlan) return;
    setSelectedPlan(finishedPlan);
  }, [finishedPlan, setSelectedPlan]);

  if (!selectedPlan) return null;

  function handleSelectPoint(point: { id: number }) {
    if (selectedPoints.includes(point.id)) {
      setSelectedPoints(selectedPoints.filter((p) => p !== point.id));
    } else {
      setSelectedPoints([...selectedPoints, point.id]);
    }
  }

  function handleSelectGeometry(geometry: { id: number }) {
    if (selectedGeometries.includes(geometry.id)) {
      setSelectedGeometries(
        selectedGeometries.filter((g) => g !== geometry.id)
      );
    } else {
      setSelectedGeometries([...selectedGeometries, geometry.id]);
    }
  }

  function handleSelectAll() {
    setSelectedPoints(
      selectedPlan?.points_data.flatMap((point) => point.id) as number[]
    );
    setSelectedGeometries(
      selectedPlan?.geometries?.flatMap((geometry) => geometry.id) || []
    );
  }

  function handleSelectNone() {
    setSelectedPoints([]);
    setSelectedGeometries([]);
  }

  return (
    <div className="space-y-3 bg-slate-50 p-3">
      <div className="flight-plan-card p-3">
        <FlightPlanSummary plan={selectedPlan}
          count={(selectedPlan.points_data?.length ?? 0) + (selectedPlan.geometries?.length ?? 0)} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="panel-action-link panel-action-link--primary" onClick={handleSelectAll}>Selecteer alle</button>
        <button type="button" className="panel-action-link panel-action-link--primary" onClick={handleSelectNone}>Selecteer geen</button>
        <span role="status" className="ml-auto text-sm text-shell-label">{selectedPoints.length + selectedGeometries.length} geselecteerd</span>
      </div>

      {selectedPlan.points_data.length === 0 && !(selectedPlan.geometries?.length) && (
        <p className="p-3 text-sm text-shell-label">Geen aandachtspunten of geometrieën gevonden.</p>
      )}
      <div className="space-y-2">
      <Points
        points={selectedPlan.points_data}
        selectedPoints={selectedPoints}
        onSelectPoint={handleSelectPoint}
        onFocusPoint={(pointId) => setSelectedPoints([pointId])}
      />

      {/* Geometries */}
      <Geometries
        geometries={selectedPlan.geometries || []}
        selectedGeometries={selectedGeometries}
        onSelectGeometry={handleSelectGeometry}
        onFocusGeometry={(geometryId) => setSelectedGeometries([geometryId])}
      />
      </div>
    </div>
  );
}
