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
      <table className="min-w-max border border-border text-left text-[11px] text-text-muted shadow-sm rtl:text-right">
        {children}
      </table>
    </div>
  );
}
