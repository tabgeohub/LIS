import Header from "./Header";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import Buttons from "./Buttons";
import SingleGeometry from "./SingleGeometry";
import type { Geometry } from "hooks/features";
import { geometryDisplayName } from "./EditForm/helpers/labels";

type Props = {
  filterTermSetter: (term: string) => void;
  onOpenFilter: () => void;
  dbGeometries: Geometry[];
  filteredGeometries: Geometry[];
  selectedGeometry: Geometry | null;
  onSelectGeometry: (geometry: Geometry) => void;
  onEditClick: (geometry: Geometry) => void;
  onDeleteClick: (geometry: Geometry) => void;
};

export function EditGeometryListView(props: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="shrink-0">
        <Header
          setFilterTerm={props.filterTermSetter}
          onOpenFilter={props.onOpenFilter}
          resultCount={props.filteredGeometries.length}
        />
      </div>
      <ScrollButtonsLayout
        className="observation-layout min-h-0 flex-1"
        buttons={
          <Buttons
            selectedGeometry={props.selectedGeometry}
            onEditClick={props.onEditClick}
            onDeleteClick={props.onDeleteClick}
          />
        }
      >
        <div className="flight-plan-list">
          {props.filteredGeometries.length === 0 && (
            <div className="flex flex-col items-center justify-center px-lis-section py-lis-outer">
              <p role="status" className="text-center text-sm text-shell-label">
                Geen geometrieën gevonden
              </p>
            </div>
          )}
          {props.filteredGeometries.map((geometry) => (
            <SingleGeometry
              key={geometry.id}
              geometry={geometry}
              selected={props.selectedGeometry?.id === geometry.id}
              onSelect={props.onSelectGeometry}
            />
          ))}
        </div>
      </ScrollButtonsLayout>
    </div>
  );
}

export function logDeleteGeometryClick(
  geometry: Geometry,
  logAction: (input: {
    message: string;
    step: string;
    newData?: Record<string, unknown>;
  }) => void
) {
  logAction({
    message: "User clicked 'Delete' button to open confirmation modal",
    step: "Edit Geometry",
    newData: { geometry: geometryDisplayName(geometry) },
  });
}
