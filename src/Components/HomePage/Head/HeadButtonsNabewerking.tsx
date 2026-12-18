import { useTabState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { nabewerkingTabs } from "./constants";
import FilterTabs from "./Common/FilterTabs";
import { useMapViewState } from "hooks/zustand/ui";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import useHandleClosePopUp from "Components/HomePage/hooks/popUpModal/useHandleClosePopUp";
import useResetTabs from "Components/HomePage/hooks/tabs/useResetTabs";
import CommonTabBtn from "./Common/CommonTabBtn";
import RibbonGroup from "./Common/RibbonGroup";
import { ribbonRowClass } from "./Common/ribbonStyles";
import { useContent } from "hooks/useContent";
import { leaveViewPlanForNavigation } from "Components/Voorbereiding/ViewPlan/useViewPlanLeaveGuard";

export default function HeadButtonsNabewerking() {
  const { setSelectedTab } = useTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { resetFeatures } = useResetFeatures();

  const { graphicsLayer, graphicsLayerHover, redGraphicsLayer } =
    useMapViewState();

  const reset = useResetTabs();

  const handleClose = useHandleClosePopUp();

  const content = useContent();

  return (
    <div className={ribbonRowClass}>
      <RibbonGroup
        label={content.nabewerking.label}
        className="self-stretch"
      >
        {nabewerkingTabs.map((item) => (
          <CommonTabBtn
            key={item.id}
            item={item}
            onClick={() => {
              if (!item.disabled) {
                if (!leaveViewPlanForNavigation()) return;
                handleClose();
                reset();
                setSelectedTab(item.id);
                setOpenSideBar(true);
                resetFeatures();
                graphicsLayer?.removeAll();
                graphicsLayerHover?.removeAll();
                redGraphicsLayer?.removeAll();
              }
            }}
          />
        ))}
      </RibbonGroup>

      <FilterTabs />
    </div>
  );
}
