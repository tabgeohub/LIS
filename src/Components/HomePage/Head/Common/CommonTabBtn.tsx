import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import RibbonToolBtn, { type RibbonToolItem } from "./RibbonToolBtn";
import { isPersistentRibbonTool } from "./lisIconRegistry";

export default function CommonTabBtn({
  item,
  onClick,
}: {
  item: RibbonToolItem;
  onClick: () => void;
}) {
  const { selectedTab } = useTabState();
  const { resetFeatures } = useResetFeatures();
  const logAction = useLogAction();
  const persistent = isPersistentRibbonTool(item.id);

  return (
    <RibbonToolBtn
      item={item}
      persistent={persistent}
      selected={persistent && selectedTab === item.id}
      onClick={() => {
        if (item.disabled) return;
        onClick();
        resetFeatures();
        logAction({ message: `User clicked ${item.label} tab` });
      }}
    />
  );
}
