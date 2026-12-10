import { useTabState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";
import { voorbereidingTabs } from "./constants";
import { useAuth } from "hooks/zustand/ui";
import FilterTabs from "./Common/FilterTabs";
import { useMapViewState } from "hooks/zustand/ui";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import useHandleClosePopUp from "Components/HomePage/hooks/popUpModal/useHandleClosePopUp";
import useResetTabs from "Components/HomePage/hooks/tabs/useResetTabs";
import CommonTabBtn from "./Common/CommonTabBtn";
import RibbonGroup from "./Common/RibbonGroup";
import { ribbonRowClass } from "./Common/ribbonStyles";
import { useContent } from "hooks/useContent";

export default function HeadButtonsVoorbereiding() {
  const { setSelectedTab } = useTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { user } = useAuth();
  const { resetFeatures } = useResetFeatures();
  const { graphicsLayer, graphicsLayerHover, redGraphicsLayer } =
    useMapViewState();
  const handleClose = useHandleClosePopUp();

  const reset = useResetTabs();

  const content = useContent();

  const primaryPairTabs = voorbereidingTabs.slice(0, 2);
  const restVoorbereidingTabs = voorbereidingTabs.slice(2);

  const handleVoorbereidingTabClick = (item: (typeof voorbereidingTabs)[0]) => {
    if (!item.disabled && user.user_id !== 0) {
      reset();
      handleClose();
      setSelectedTab(item.id);
      setOpenSideBar(true);
      resetFeatures();
      graphicsLayer?.removeAll();
      graphicsLayerHover?.removeAll();
      redGraphicsLayer?.removeAll();
    }
  };

  return (
    <div className={ribbonRowClass}>
      <RibbonGroup label={content.voorbereiding.creatieBoxLabel}>
        {primaryPairTabs.map((item) => (
          <CommonTabBtn
            key={item.id}
            item={item}
            onClick={() => handleVoorbereidingTabClick(item)}
          />
        ))}
      </RibbonGroup>

      <RibbonGroup label={content.voorbereiding.label}>
        {restVoorbereidingTabs.map((item) => (
          <CommonTabBtn
            key={item.id}
            item={item}
            onClick={() => handleVoorbereidingTabClick(item)}
          />
        ))}
      </RibbonGroup>

      <FilterTabs />
    </div>
  );
}
