import { useTabState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { toolsTabs } from "./constants";
import FilterTabs from "./Common/FilterTabs";
import { useMapViewState } from "hooks/zustand/ui";
import { useState } from "react";
import Exporter from "Components/HomePageTools/Exporter";
import Uploaden from "Components/HomePageTools/Uploaden";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import useHandleClosePopUp from "Components/HomePage/hooks/popUpModal/useHandleClosePopUp";
import useResetTabs from "Components/HomePage/hooks/tabs/useResetTabs";
import CommonTabBtn from "./Common/CommonTabBtn";
import RibbonGroup from "./Common/RibbonGroup";
import { ribbonRowClass } from "./Common/ribbonStyles";
import { useContent } from "hooks/useContent";
import { handleToolsTabClick } from "./handleToolsTabClick";
import { leaveViewPlanForNavigation } from "Components/Voorbereiding/ViewPlan/useViewPlanLeaveGuard";

export default function HeadButtonsTools() {
  const { setSelectedTab, setOpenBevragen } = useTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { mapView, graphicsLayer, graphicsLayerHover, redGraphicsLayer } =
    useMapViewState();
  const { resetFeatures } = useResetFeatures();
  const [openExporter, setOpenExporter] = useState(false);
  const [openUploader, setOpenUploader] = useState(false);
  const handleClose = useHandleClosePopUp();
  const reset = useResetTabs();
  const content = useContent();

  return (
    <div className={ribbonRowClass}>
      <RibbonGroup label={content.tools.label}>
        {toolsTabs.map((item) => (
          <CommonTabBtn
            key={item.id}
            onClick={() => {
              if (!leaveViewPlanForNavigation()) return;
              handleClose();
              reset();
              handleToolsTabClick({
                item,
                mapView,
                graphicsLayer,
                graphicsLayerHover,
                redGraphicsLayer,
                resetFeatures,
                setOpenExporter,
                setOpenUploader,
                setOpenBevragen,
                setSelectedTab,
                setOpenSideBar,
              });
            }}
            item={item}
          />
        ))}
      </RibbonGroup>

      <FilterTabs />
      <Uploaden openUploader={openUploader} setOpenUploader={setOpenUploader} />
      <Exporter openExporter={openExporter} setOpenExporter={setOpenExporter} />
    </div>
  );
}
