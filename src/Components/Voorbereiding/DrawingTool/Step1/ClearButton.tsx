import { TbTrash } from "react-icons/tb";
import { drawingToolClearButtonClass } from "../drawingToolChrome";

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
      className={drawingToolClearButtonClass}
      title="Alle tekeningen wissen"
    >
      <TbTrash aria-hidden className="size-4" />
      Alles wissen
    </button>
  );
}
