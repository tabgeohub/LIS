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
import { classNames } from "helpers/dom/classNames";
import { useContent } from "hooks/useContent";
import { leaveViewPlanForNavigation } from "Components/Voorbereiding/ViewPlan/useViewPlanLeaveGuard";

const creationTabs = voorbereidingTabs.filter(
  ({ id }) => id === "enrichedAddPoint" || id === "tekengereedschap"
);
const planningTabs = voorbereidingTabs.filter((item) => !creationTabs.includes(item));

export default function HeadButtonsVoorbereiding({
  page,
}: {
  page: "creatie" | "voorbereiding";
}) {
  const { setSelectedTab } = useTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { user } = useAuth();
  const { resetFeatures } = useResetFeatures();
  const { graphicsLayer, graphicsLayerHover, redGraphicsLayer } =
    useMapViewState();
  const handleClose = useHandleClosePopUp();

  const reset = useResetTabs();

  const content = useContent();
  const isCreation = page === "creatie";
  const items = isCreation ? creationTabs : planningTabs;
  const label = isCreation ? content.voorbereiding.creatieBoxLabel : content.voorbereiding.label;

  const handleVoorbereidingTabClick = (item: (typeof voorbereidingTabs)[0]) => {
    if (!item.disabled && user.user_id !== 0) {
      if (!leaveViewPlanForNavigation()) return;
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
    <div
      className={classNames(ribbonRowClass, !isCreation && "lis-planning-ribbon")}
      data-ribbon-page={page}
    >
      <RibbonGroup label={label}>
        {items.map((item) => (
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
