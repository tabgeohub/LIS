import { IconType } from "react-icons";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import {
  bottomTabButtonClass,
  bottomTabIconClass,
  bottomTabLabelClass,
} from "../leftPanelStyles";

export function SelectedTabButton(props: {
  selectedBottomTab: string;
  tabName: string | undefined;
  IconComponent?: IconType;
  iconSrc?: string;
  iconPath?: string;
  onSelect: () => void;
}) {
  const { selectedBottomTab, tabName, IconComponent, iconSrc, iconPath, onSelect } =
    props;
  const isActive = selectedBottomTab === "topTabs";

  return (
    <button type="button" className={bottomTabButtonClass(isActive)} onClick={onSelect}>
      {iconPath ? (
        <LisIcon relativePath={iconPath} className="h-5 w-5" />
      ) : iconSrc ? (
        <img
          src={`${iconSrc}?v=3`}
          alt=""
          width={22}
          height={22}
          className={`${bottomTabIconClass} size-[22px] rounded-[5px] object-contain`}
          aria-hidden
          draggable={false}
        />
      ) : IconComponent ? (
        <IconComponent className={bottomTabIconClass} aria-hidden />
      ) : null}
      <span className={`${bottomTabLabelClass} capitalize`}>{tabName}</span>
    </button>
  );
}
