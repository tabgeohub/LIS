import { ReactNode } from "react";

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
    <div
      className="flex cursor-pointer gap-x-4 border border-border px-2 py-2 hover:bg-primary-muted"
      onClick={onClick}
    >
      <div className="mt-1 text-2xl text-primary">{icon}</div>
      <div>
        <p className="text-[14px] font-semibold text-text">{title}</p>
        <p className="text-[12px] text-text-muted">{subtitle}</p>
      </div>
    </div>
  );
}
