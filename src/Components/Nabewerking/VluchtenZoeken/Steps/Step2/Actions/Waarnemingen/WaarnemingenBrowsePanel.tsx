import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import type { TabType } from "Types";
import { ActionType } from "../..";
import { WaarnemingenButtons } from "./WaarnemingenButtons";
import { WaarnemingenList } from "./WaarnemingenList";
import type { useWaarnemingenFilters } from "./useWaarnemingenFilters";

type Model = ReturnType<typeof useWaarnemingenFilters>;

export function WaarnemingenBrowsePanel(props: {
  model: Model;
  setAction: (value: ActionType) => void;
  setSelectedTab: (value: TabType) => void;
}) {
  const { model, setAction, setSelectedTab } = props;
  const content = useContent();
  usePanelHelp(content.nabewerking.vluchtenZoeken.step2.waarnemingen.text);
  return (
    <>
      <ScrollButtonsLayout
        setFilterTerm={model.setValue}
        className="observation-layout"
        buttons={
          <WaarnemingenButtons
            setAction={setAction}
            setValue={model.setValue}
            setOpenEdit={model.setOpenEdit}
            setSelectedTab={setSelectedTab}
            canNext={!!(model.selectedPoint || model.selectedGeometry)}
          />
        }
      >
        <WaarnemingenList
          filteredGeometries={model.filteredGeometries}
          filteredPoints={model.filteredPoints}
          selectedGeometry={model.selectedGeometry}
          selectedPoint={model.selectedPoint}
          setSelectedGeometry={model.setSelectedGeometry}
          setSelectedPoint={model.setSelectedPoint}
        />
      </ScrollButtonsLayout>
    </>
  );
}
