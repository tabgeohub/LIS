import ChevronButton from "../Common/ChevronButton";
import { MapFullscreenButton } from "./MapFullscreenButton";
import PopupModal from "../Common/PopupModal";
import FeatureLayerPopup from "../Common/FeatureLayerPopup";
import Bevragen from "Components/HomePageTools/Bevragen";
import HoveredPointPopup from "./HoveredPointPopup";
import { MapTopMessageBanner } from "./MapTopMessageBanner";
import { MapPathPointPopup } from "./MapPathPointPopup";
import { MapHealthNotice } from "./MapHealthNotice";
import type { useMapViewCompModel } from "./useMapViewCompModel";
import { useWorkspacePanels } from "../Common/WorkspacePanelContext";
import { useTabState } from "hooks/zustand/ui";
import { mapFloatingPanelClass } from "./mapChromeStyles";

type Model = ReturnType<typeof useMapViewCompModel>;

export function MapViewOverlays(model: Model) {
  const { rightAvailable, rightVisible, setRightVisible, needsSwitch } = useWorkspacePanels();
  const openBevragen = useTabState((state) => state.openBevragen);
  return (
    <>
      <MapHealthNotice />
      <ChevronButton
        setOpenSideBar={model.setOpenSideBar}
        openSideBar={model.openSideBar}
      />
      <MapFullscreenButton />
      {rightAvailable && (
        <button type="button" aria-expanded={rightVisible}
          aria-label={rightVisible ? "Rechterpaneel inklappen" : "Rechterpaneel uitklappen"}
          title={needsSwitch
            ? (rightVisible ? "Rechterpaneel inklappen om ruimte voor de kaart te maken" : "Rechterpaneel uitklappen")
            : (rightVisible ? "Rechterpaneel inklappen" : "Rechterpaneel uitklappen")}
          className="lis-chrome-icon-btn absolute right-3 top-14 z-10"
          onClick={() => setRightVisible(!rightVisible)}>
          <span aria-hidden="true">{rightVisible ? "›" : "‹"}</span>
        </button>
      )}
      <PopupModal />
      <FeatureLayerPopup />
      {openBevragen && (
        <div
          className={`absolute left-14 right-14 top-14 z-20 max-h-[calc(100%-5rem)] max-w-md overflow-y-auto ${mapFloatingPanelClass}`}
        >
          <Bevragen />
        </div>
      )}
      <HoveredPointPopup />
      <MapTopMessageBanner
        topMessage={model.topMessage}
        setTopMessage={model.setTopMessage}
      />
      <MapPathPointPopup
        selectedPathPoint={model.selectedPathPoint}
        setSelectedPathPoint={model.setSelectedPathPoint}
      />
    </>
  );
}
