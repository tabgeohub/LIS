import { ReactNode } from "react";

export type SearchedResultAction = {
  key: string;
  icon: ReactNode;
  title: string;
  description: string;
  onClick: () => void;
};

export default function SearchedResultsActionsMenu({
  actions,
}: {
  actions: SearchedResultAction[];
}) {
  return (
    <div className="thin-scrollbar absolute right-1 top-full z-50 max-h-[min(55vh,400px)] w-[min(360px,calc(100%-8px))] overflow-y-auto rounded-card border border-shell-border bg-white p-1.5 shadow-jubilation">
      {actions.map((action) => (
        <button type="button" key={action.key} onClick={action.onClick}
          className="flex min-h-11 w-full items-center gap-3 rounded-control px-3 py-2 text-left hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary">
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary [&_svg]:!m-0 [&_svg]:!size-5" aria-hidden>{action.icon}</span>
          <span className="min-w-0"><span className="block text-sm font-semibold text-shell-text">{action.title}</span>
            <span className="sr-only">{action.description}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
