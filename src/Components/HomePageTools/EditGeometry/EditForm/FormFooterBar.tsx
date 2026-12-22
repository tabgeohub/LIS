import type { ReactNode } from "react";

export default function FormFooterBar({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-white p-3">
      {children}
    </div>
  );
}
