export function ParentItemRow({
  isDisabled,
  children,
}: {
  isDisabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex relative items-center justify-between border-b border-shell-border px-3 text-sm text-shell-text hover:bg-shell-hover transition-colors duration-[120ms] motion-reduce:transition-none ${
        isDisabled ? "opacity-60 pointer-events-none" : "cursor-pointer"
      }`}
    >
      {children}
    </div>
  );
}
