import { TbTrash } from "react-icons/tb";
import { classNames } from "helpers/dom/classNames";

interface ClearButtonProps {
  onClear: () => void;
  hasGraphics: boolean;
}

export default function ClearButton({ onClear, hasGraphics }: ClearButtonProps) {
  return (
    <button
      type="button"
      onClick={onClear}
      disabled={!hasGraphics}
      className={classNames(
        "flex items-center justify-center gap-1.5 rounded-control px-3 py-2 text-xs font-semibold",
        "transition-colors duration-theme ease-theme",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/40",
        hasGraphics
          ? "cursor-pointer bg-danger text-white hover:bg-danger/90"
          : "cursor-not-allowed bg-danger text-white opacity-[0.45]"
      )}
      title="Alle tekeningen wissen"
    >
      <TbTrash className="h-3.5 w-3.5" />
      <span>Alles wissen</span>
    </button>
  );
}
