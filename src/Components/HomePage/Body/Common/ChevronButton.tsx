import useLogAction from "hooks/useLogAction";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import { LIS_MAP_CONTROL_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";

export default function ChevronButton({
  setOpenSideBar,
  openSideBar,
}: {
  setOpenSideBar: (value: boolean) => void;
  openSideBar: boolean;
}) {
  const logAction = useLogAction();
  const label = openSideBar ? "Zijpaneel inklappen" : "Zijpaneel uitklappen";

  return (
    <button
      type="button"
      aria-expanded={openSideBar}
      aria-label={label}
      title={label}
      className="lis-chrome-icon-btn absolute left-2 top-2 z-10"
      onClick={() => {
        setOpenSideBar(!openSideBar);
        logAction({
          message: `User clicked on 'ChevronButton' to set openSideBar to ${
            openSideBar ? "closed" : "open"
          }`,
        });
      }}
    >
      <LisIcon
        relativePath={LIS_MAP_CONTROL_ICONS.panelToggle}
            className="h-[18px] w-[18px]"
      />
    </button>
  );
}
