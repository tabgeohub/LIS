import FeatureSelection from "../../../FlightPlan/Common/FeatureSelection";
import Filter from "../../../FlightPlan/Common/Filter";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import Buttons from "./Buttons";
import type { useAddPointToPlanModel } from "./useAddPointToPlanModel";

type Model = ReturnType<typeof useAddPointToPlanModel>;

const HELP =
  "Selecteer aandachtspunten en geometrieën om toe te voegen aan dit vluchtplan.";

export function AddPointToPlanView({ model }: { model: Model }) {
  if (model.openFilter) {
    return (
      <div className="h-full p-1.5">
        <Filter
          herhalen={null}
          setOpenFilter={model.setOpenFilter}
          setFilteredPoints={(points) => {
            const ids = new Set(model.availablePoints.map((p) => p.id));
            model.setCriteriaPoints(points.filter((p) => ids.has(p.id)));
          }}
          setFilteredGeometries={(geometries) => {
            const ids = new Set(model.availableGeometries.map((g) => g.id));
            model.setCriteriaGeometries(geometries.filter((g) => ids.has(g.id)));
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full">
      <WizardLoadingOverlay show={model.loading} variant="stacked" />
      <FeatureSelection
        herhalen={false}
        search={model.search}
        setSearch={model.setSearch}
        category={model.category}
        setCategory={model.setCategory}
        points={model.filteredPoints}
        geometries={model.filteredGeometries}
        selectedPoints={model.selectedPointIds}
        setSelectedPoints={model.setSelectedPointIds}
        selectedGeometries={model.selectedGeometryIds}
        setSelectedGeometries={model.setSelectedGeometryIds}
        openFilter={() => model.setOpenFilter(true)}
        helpText={HELP}
        stepLabel="Add points to plan"
        footer={
          <Buttons
            selectedPointIds={model.selectedPointIds}
            selectedGeometryIds={model.selectedGeometryIds}
            update={model.update}
          />
        }
      />
    </div>
  );
}
