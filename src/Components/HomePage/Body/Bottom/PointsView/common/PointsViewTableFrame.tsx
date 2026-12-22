import type { ReactNode } from "react";

export function PointsViewTableFrame({
  containerHeight,
  children,
}: {
  containerHeight?: number;
  children: ReactNode;
}) {
  return (
    <div
      className="w-max min-w-full"
      style={{
        minHeight:
          typeof containerHeight === "number"
            ? `${containerHeight}px`
            : undefined,
      }}
    >
      <table className="min-w-max border border-border text-left text-sm text-shell-label shadow-sm rtl:text-right">
        {children}
      </table>
    </div>
  );
}
