import { useTabState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import RibbonToolBtn, { type RibbonToolItem } from "./RibbonToolBtn";
import { isPersistentRibbonTool } from "./lisIconRegistry";

export default function CommonTabBtn({
  item,
  onClick,
  className,
}: {
  item: RibbonToolItem;
  onClick: () => void;
  className?: string;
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
      className={className}
      onClick={() => {
        if (item.disabled) return;
        onClick();
        resetFeatures();
        logAction({ message: `User clicked ${item.label} tab` });
      }}
    />
  );
}
