import { FaMinus, FaPlus } from "react-icons/fa6";

export function OndergrondHeader(props: {
  openCheck: boolean;
  setOpenCheck: (value: boolean) => void;
  ondergrond: boolean;
  setOndergrond: (value: boolean) => void;
}) {
  const expandLabel = props.openCheck
    ? "Ondergrond inklappen"
    : "Ondergrond uitklappen";

  return (
    <div className="flex items-center justify-between px-3 py-1 text-sm text-shell-text transition-colors duration-[120ms] motion-reduce:transition-none hover:bg-shell-hover">
      <div className="flex w-full items-center gap-2">
        <button
          type="button"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-control text-shell-caption focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          aria-expanded={props.openCheck}
          aria-label={expandLabel}
          onClick={() => props.setOpenCheck(!props.openCheck)}
        >
          {props.openCheck ? <FaMinus /> : <FaPlus />}
        </button>
        <input
          id="ondergrond"
          checked={props.ondergrond}
          onChange={(e) => props.setOndergrond(e.target.checked)}
          type="checkbox"
          className="checkboxClass"
        />
        <label htmlFor="ondergrond" className="cursor-pointer select-none">
          Ondergrond
        </label>
      </div>
      <div className="text-sm text-shell-caption" aria-hidden="true">
        <div className="mr-1 mt-0.5 h-2 w-2 rotate-45 border-b border-r border-shell-border" />
      </div>
    </div>
  );
}
