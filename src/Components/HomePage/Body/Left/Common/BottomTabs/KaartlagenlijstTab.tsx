import { BottomTabButton } from "./BottomTabButton";
import { LIS_MAP_CONTROL_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";

export default function KaartlagenlijstTab() {
  return (
    <BottomTabButton
      tabKey="Kaartlagenlijst"
      label="Kaartlagenlijst"
      iconPath={LIS_MAP_CONTROL_ICONS.layers}
      iconOnly
      logMessage="User clicked on 'KaartlagenlijstTab' in the 'BottomTabs' component"
      logStep="BottomTabs"
    />
  );
}
