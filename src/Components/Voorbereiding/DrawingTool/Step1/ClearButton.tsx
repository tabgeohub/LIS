import { TbTrash } from "react-icons/tb";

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
      className="mr-auto inline-flex h-[35px] items-center gap-1.5 rounded-md px-2 text-xs font-medium text-red-700 enabled:hover:bg-red-50 focus-visible:outline-primary-dark disabled:cursor-not-allowed disabled:text-slate-400"
      title="Alle tekeningen wissen"
    >
      <TbTrash aria-hidden className="size-4" />
      Alles wissen
    </button>
  );
}
