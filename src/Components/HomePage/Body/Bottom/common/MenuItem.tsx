import React from "react";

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
    <div
      className="flex cursor-pointer items-start gap-3 border-b border-border p-2 hover:bg-primary-muted"
      onClick={onClick}
    >
      <div>{icon}</div>

      <div>
        <p className="text-[14px] font-semibold text-text">{title}</p>
        <p className="text-[12px] text-text-muted">{description}</p>
      </div>
    </div>
  );
}

export default React.memo(MenuItem);

