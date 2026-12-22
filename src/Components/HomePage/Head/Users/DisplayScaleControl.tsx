import { useId, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import {
  changeDisplayScale,
  getDisplayScale,
  maxDisplayScale,
  minDisplayScale,
} from "helpers/dom/displayScale";

const scaleButtonClass =
  "grid size-9 shrink-0 place-items-center rounded-control text-primary hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:text-text-disabled disabled:hover:bg-transparent";

export default function DisplayScaleControl() {
  const labelId = useId();
  const [scale, setScale] = useState(getDisplayScale);

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border px-4 py-2"
    >
      <span id={labelId} className="text-sm font-medium text-text">
        Weergavegrootte
      </span>
      <div className="flex shrink-0 items-center gap-1 rounded-control border border-border px-0.5">
        <button
          type="button"
          className={scaleButtonClass}
          aria-label="Weergave verkleinen"
          disabled={scale === minDisplayScale}
          onClick={() => setScale(changeDisplayScale(-1))}
        >
          <FiMinus className="size-4" aria-hidden />
        </button>
        <output
          aria-label="Huidige weergavegrootte"
          className="min-w-[3rem] text-center text-sm font-semibold tabular-nums text-text"
        >
          {scale}%
        </output>
        <button
          type="button"
          className={scaleButtonClass}
          aria-label="Weergave vergroten"
          disabled={scale === maxDisplayScale}
          onClick={() => setScale(changeDisplayScale(1))}
        >
          <FiPlus className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
