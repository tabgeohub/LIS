import type { ReactNode } from "react";
import { IoMdClose } from "react-icons/io";

type ConfirmModalChromeProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
  closeLabel?: string;
};

/** Shared title / divider / action-row chrome for confirm dialogs (iOS dialog family). */
export default function ConfirmModalChrome({
  title,
  onClose,
  children,
  actions,
  className = "",
  closeLabel = "Sluiten",
}: ConfirmModalChromeProps) {
  return (
    <div className={className}>
      <div className="grid grid-cols-[2rem_1fr_2rem] items-center border-b border-border bg-surface px-3 py-3">
        <span aria-hidden />
        <h3 className="text-center text-sm font-semibold text-text">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="justify-self-end flex h-7 w-7 items-center justify-center rounded-control text-text-muted transition-colors duration-theme hover:bg-primary-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <IoMdClose className="text-lg" aria-hidden />
        </button>
      </div>

      <div className="px-lis-outer py-lis-section">
        {children}
        {actions != null ? (
          <div className="mt-lis-section flex flex-wrap justify-end gap-x-lis-row gap-y-lis-row">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
