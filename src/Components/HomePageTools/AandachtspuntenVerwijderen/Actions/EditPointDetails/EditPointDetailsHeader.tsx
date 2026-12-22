import { useTabState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { panelCloseButtonClass, panelSectionHeaderClass, panelSectionTitleClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";

export function EditPointDetailsHeader({ title }: { title: string }) {
  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();

  return (
      <div className={panelSectionHeaderClass}>
        <h4 className={panelSectionTitleClass}>{title}</h4>
        <button
          type="button"
          aria-label="Paneel sluiten"
          className={panelCloseButtonClass}
          onClick={() => {
            setSelectedTab("none");
            setSelectedBottomTab("Kaartlagenlijst");
          }}
        >
          ×
        </button>
      </div>
  );
}
