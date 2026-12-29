import React from "react";
import {
  actionRowButtonClass,
  actionRowDescriptionClass,
  actionRowIconClass,
  actionRowTitleClass,
} from "../bottomPanelClasses";

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

function MenuItem({
  icon,
  title,
  description,
  onClick,
}: MenuItemProps) {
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
        <p className={actionRowDescriptionClass}>{description}</p>
      </div>
    </button>
  );
}

export default React.memo(MenuItem);
