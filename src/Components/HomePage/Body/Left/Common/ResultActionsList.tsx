import type { ReactNode } from "react";

export type ResultAction = {
  key: string;
  icon: ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
};

/** Shared action rows for the results menus; unavailable actions stay visible. */
export default function ResultActionsList({ actions }: { actions: ResultAction[] }) {
  return (
    <div className="divide-y divide-shell-border">
      {actions.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={!action.onClick}
          onClick={action.onClick}
          className="flex w-full items-start gap-3 bg-white p-3 text-left hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-white disabled:opacity-60"
        >
          <span aria-hidden className="mt-0.5 shrink-0 text-xl text-primary">{action.icon}</span>
          <span className="min-w-0">
            <span className="block break-words text-sm font-semibold text-shell-text">{action.title}</span>
            <span className="block break-words text-sm text-shell-label">{action.description}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
