import FeatureSelection from "../../FlightPlan/Common/FeatureSelection";
import type { StepContentListSelectionProps } from "./stepContentListSelectionProps";

const REPEATING_HELP =
  "(1) Selecteer de gewenste herhalende aandachtspunten en klik op 'Volgende'. Selecteer meerdere aandachtspunten door de Ctrl toets ingedrukt te houden.";
const OTHER_HELP =
  "(2) Selecteer de gewenste overige aandachtspunten en klik op 'Toevoegen'. Selecteer meerdere aandachtspunten door de Ctrl toets ingedrukt te houden.";

export default function StepContentLists(
  input: StepContentListSelectionProps & { herhalen: boolean }
) {
  return (
    <FeatureSelection
      herhalen={input.herhalen}
      search={input.search}
      setSearch={input.setSearch}
      category={input.category}
      setCategory={input.setCategory}
      points={input.displayedPoints}
      geometries={input.displayedGeometries}
      selectedPoints={input.selectedPoints}
      setSelectedPoints={input.setSelectedPoints}
      selectedGeometries={input.selectedGeometries}
      setSelectedGeometries={input.setSelectedGeometries}
      openFilter={() => input.setOpenFilter(true)}
      footer={input.buttons}
      helpText={input.herhalen ? REPEATING_HELP : OTHER_HELP}
      stepLabel={input.herhalen ? "Second step" : "Third step"}
    />
  );
}
