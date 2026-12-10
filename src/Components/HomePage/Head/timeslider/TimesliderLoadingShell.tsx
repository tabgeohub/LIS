export function TimesliderLoadingShell() {
  return (
    <div className="flex w-full items-center px-3" role="status">
      <div className="flex min-h-[76px] w-full items-center justify-center px-2 py-1">
        <p className="text-xs font-medium text-shell-caption motion-reduce:animate-none animate-pulse">
          Laden...
        </p>
      </div>
    </div>
  );
}
