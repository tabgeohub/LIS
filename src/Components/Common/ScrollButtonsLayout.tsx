import { classNames } from "helpers/dom/classNames";

export default function ScrollButtonsLayout({
  children,
  buttons,
  setFilterTerm,
  className,
}: {
  children: React.ReactNode;
  buttons: React.ReactNode;
  setFilterTerm?: (value: string) => void;
  className?: string;
}) {
  function handleFilter(value: string) {
    if (setFilterTerm) {
      setFilterTerm(value);
    }
  }

  return (
    <div className={classNames("h-full", className)}>
      <div className="h-full">
        {setFilterTerm && (
          <div className="border-b border-border bg-surface">
            <div className="px-lis-section pb-lis-row pt-lis-row">
              <input
                placeholder="Filter resultaten"
                onChange={(e) => handleFilter(e.target.value)}
                className="inputClass !py-1.5 placeholder:text-[12px]"
              />
            </div>
          </div>
        )}

        <div className="thin-scrollbar max-h-[85%] flex-grow overflow-y-scroll bg-white pb-20">
          {children}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 flex w-full flex-wrap items-center justify-end gap-x-lis-row gap-y-lis-row border-t border-border bg-white px-lis-section py-lis-row">
        {buttons}
      </div>
    </div>
  );
}
