import { useSelectedBottomTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { FaInfoCircle } from "react-icons/fa";
import {
  bottomTabButtonClass,
  bottomTabIconClass,
  bottomTabLabelClass,
} from "../leftPanelStyles";

export default function ResultTab() {
  const { selectedBottomTab, setSelectedBottomTab } =
    useSelectedBottomTabState();

  const logAction = useLogAction();
  const isActive = selectedBottomTab === "result";

  return (
    <button
      type="button"
      className={bottomTabButtonClass(isActive)}
      onClick={() => {
        setSelectedBottomTab("result");

        logAction({
          message: `User clicked on 'Resultaten'`,
          step: "BottomTabs - ResultTab",
        });
      }}
    >
      <FaInfoCircle className={bottomTabIconClass} aria-hidden />
      <span className={`${bottomTabLabelClass} capitalize`}>Resultaten</span>
    </button>
  );
}
