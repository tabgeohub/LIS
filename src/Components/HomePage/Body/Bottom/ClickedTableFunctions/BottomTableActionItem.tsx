import { ReactNode } from "react";
import {
  actionRowButtonClass,
  actionRowDescriptionClass,
  actionRowIconClass,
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
      <span className={actionRowIconClass} aria-hidden>
        {icon}
      </span>
      <div>
        <p className={actionRowTitleClass}>{title}</p>
        <p className={actionRowDescriptionClass}>{subtitle}</p>
      </div>
    </button>
  );
}
