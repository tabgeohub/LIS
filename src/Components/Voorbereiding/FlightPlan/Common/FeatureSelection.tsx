import { useCallback, useMemo, type ReactNode } from "react";
import { findNearestPoint } from "hooks/hover-click/nearestPoint";
import { useWizardButtons } from "hooks/wizard/useWizardButtons";
import type { Geometry } from "hooks/features";
import type { EnrichedPointType } from "Types";
import Header from "./Header";
import PointsList from "./PointsList";
import SelectButtons from "./SelectButtons";
import FeatureCard from "./FeatureCard";
import { filterFeatures, updateVisibleSelection, type Category } from "./filterFeatures";
import { useGeometriesListModel } from "./useGeometriesListModel";

type Props = {
  herhalen: boolean;
  search: string;
  setSearch: (value: string) => void;
  category: Category;
  setCategory: (value: Category) => void;
  points: EnrichedPointType[];
  geometries: Geometry[];
  selectedPoints: number[];
  selectedGeometries: number[];
  setSelectedPoints: (ids: number[]) => void;
  setSelectedGeometries: (ids: number[]) => void;
  openFilter: () => void;
  footer: ReactNode;
  helpText?: string;
  stepLabel?: string;
  showFilter?: boolean;
};

export default function FeatureSelection(props: Props) {
  const { herhalen, selectedPoints, selectedGeometries, setSelectedPoints } = props;
  const { search, setSearch, category, setCategory } = props;
  const { withLog } = useWizardButtons(
    props.stepLabel ?? (herhalen ? "Second step" : "Third step")
  );
  const visible = useMemo(
    () => filterFeatures(props.points, props.geometries, search, category),
    [props.points, props.geometries, search, category]
  );
  const togglePoint = useCallback((id: number) => {
    setSelectedPoints(updateVisibleSelection(selectedPoints, [id], !selectedPoints.includes(id)));
  }, [selectedPoints, setSelectedPoints]);

  const selectNearbyPoint = useCallback((event: __esri.ViewClickEvent) => {
    if (!event.mapPoint) return;
    const point = findNearestPoint({
      points: visible.points,
      latitude: Number(event.mapPoint.latitude),
      longitude: Number(event.mapPoint.longitude),
      maxDistanceMeters: 5000,
    });
    if (point) togglePoint(point.id);
  }, [visible.points, togglePoint]);

  const model = useGeometriesListModel({
    geometries: visible.geometries,
    selectedGeometries,
    setSelectedGeometries: props.setSelectedGeometries,
    onMapMiss: selectNearbyPoint,
  });
  const geometryIds = new Set(selectedGeometries);

  return (
    <div className="flex h-full min-h-[250px] flex-col bg-white">
      <div className="shrink-0 border-b border-slate-200 px-3 pt-2">
        <Header
          herhalen={herhalen}
          filterText={search}
          setFilterText={setSearch}
          counts={visible.counts}
          category={category}
          setCategory={setCategory}
          openFilter={withLog("User clicked 'Filter' button", props.openFilter)}
          helpText={props.helpText}
          showFilter={props.showFilter}
        />
        <SelectButtons
          points={{
            visible: visible.points.map((item) => item.id),
            selected: selectedPoints,
            setSelected: setSelectedPoints,
          }}
          geometries={{
            visible: visible.geometries.map((item) => item.id),
            selected: selectedGeometries,
            setSelected: props.setSelectedGeometries,
          }}
        />
      </div>
      <div className="flight-plan-list thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        {!visible.counts[category] && (
          <p className="p-4 text-center text-sm text-slate-500">Geen resultaten</p>
        )}
        {model.sortedGeometries.map((shape) => (
          <FeatureCard
            key={shape.id}
            type={shape.type}
            title={shape.omschrijving}
            activity={shape.activiteit}
            organization={shape.organisatie}
            note={shape.specifiek_letten_op}
            repeat={herhalen}
            selected={geometryIds.has(shape.id)}
            onMouseEnter={() => model.hover.handleHoveredGeometry(shape)}
            onMouseLeave={model.hover.handleRemoveHoveredGeometry}
            onToggle={() => model.handleGeometryClick(shape)}
          />
        ))}
        <PointsList points={visible.points} selected={selectedPoints} toggle={togglePoint} herhalen={herhalen} />
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white p-2 [&>button:first-child]:mr-auto">
        {props.footer}
      </div>
    </div>
  );
}
