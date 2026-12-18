import { ReactNode } from "react";
import { IconType } from "react-icons";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import {
  bottomTabButtonClass,
  bottomTabIconClass,
  bottomTabLabelClass,
} from "../leftPanelStyles";

/** Shared bottom-tab button used by Kaartlagenlijst / Searched / Result tabs. */
export function BottomTabButton(props: {
  tabKey: string;
  label: ReactNode;
  Icon?: IconType;
  iconPath?: string;
  logMessage: string;
  logStep: string;
  iconOnly?: boolean;
  activeWhen?: (selectedBottomTab: string) => boolean;
}) {
  const { selectedBottomTab, setSelectedBottomTab } =
    useSelectedBottomTabState();
  const logAction = useLogAction();
  const isActive =
    props.activeWhen?.(selectedBottomTab) ??
    selectedBottomTab === props.tabKey;

  return (
    <button
      type="button"
      className={bottomTabButtonClass(isActive)}
      aria-label={props.iconOnly && typeof props.label === "string" ? props.label : undefined}
      title={props.iconOnly && typeof props.label === "string" ? props.label : undefined}
      onClick={() => {
        setSelectedBottomTab(props.tabKey);
        logAction({
          message: props.logMessage,
          step: props.logStep,
        });
      }}
    >
      {props.iconPath ? (
        <LisIcon relativePath={props.iconPath} className="h-5 w-5" />
      ) : props.Icon ? (
        <props.Icon className={bottomTabIconClass} aria-hidden />
      ) : null}
      {!props.iconOnly && <span className={bottomTabLabelClass}>{props.label}</span>}
    </button>
  );
}
