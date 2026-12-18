import type { ReactNode } from "react";

export default function ViewPlanPanel({ children, footer, filter }: {
  children: ReactNode;
  footer: ReactNode;
  filter?: ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {filter && <div className="shrink-0 border-b border-border p-2">{filter}</div>}
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">{children}</div>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white p-2">{footer}</div>
    </div>
  );
}
