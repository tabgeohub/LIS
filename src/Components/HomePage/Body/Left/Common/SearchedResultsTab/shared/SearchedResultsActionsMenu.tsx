import { ReactNode } from "react";

export type SearchedResultAction = {
  key: string;
  icon: ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
  disabled?: boolean;
};

const menuChromeClass =
  "thin-scrollbar max-h-[min(55vh,400px)] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation";

export default function SearchedResultsActionsMenu({
  actions,
  embedded = false,
}: {
  actions: SearchedResultAction[];
  embedded?: boolean;
}) {
  return (
    <div
      className={
        embedded
          ? "thin-scrollbar overflow-y-auto"
          : `${menuChromeClass} absolute right-1 top-full z-50 w-[min(360px,calc(100%-8px))]`
      }
    >
      {actions.map((action) => {
        const disabled = action.disabled || !action.onClick;
        return (
          <button
            type="button"
            key={action.key}
            disabled={disabled}
            onClick={action.onClick}
            className="flex min-h-11 w-full items-center gap-3 rounded-control px-3 py-2 text-left hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary [&_svg]:!m-0 [&_svg]:!size-5" aria-hidden>{action.icon}</span>
            <span className="min-w-0"><span className="block text-sm font-semibold text-shell-text">{action.title}</span>
              <span className="sr-only">{action.description}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
