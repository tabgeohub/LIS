import { ReactNode } from "react";
import {
  actionRowButtonClass,
  actionRowDescriptionClass,
  actionRowTitleClass,
} from "../bottomPanelClasses";

type BottomTableActionItemProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
};

export default function BottomTableActionItem({
  icon,
  title,
  subtitle,
  onClick,
}: BottomTableActionItemProps) {
  return (
    <button
      type="button"
      className={actionRowButtonClass}
      onClick={onClick}
    >
      <div className="mt-1 text-2xl text-primary">{icon}</div>
      <div>
        <p className={actionRowTitleClass}>{title}</p>
        <p className={actionRowDescriptionClass}>{subtitle}</p>
      </div>
    </button>
  );
}
