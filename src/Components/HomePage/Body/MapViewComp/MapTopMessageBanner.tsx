import { IoCloseOutline } from "react-icons/io5";
import { mapPopupCloseClass } from "./mapChromeStyles";

export function MapTopMessageBanner(input: {
  topMessage: { show: boolean; message: string };
  setTopMessage: (value: { message: string; show: boolean }) => void;
}) {
  if (!input.topMessage.show) return null;
  return (
    <div className="absolute left-0 top-0 z-[10000] flex w-full items-center justify-center gap-x-2 border-b border-warning/30 bg-warning/15 py-1.5 text-[12px] text-text">
      <p className="max-w-[90%] text-center font-medium">
        {input.topMessage.message}
      </p>
      <button
        type="button"
        onClick={() => input.setTopMessage({ message: "", show: false })}
        className={mapPopupCloseClass}
        aria-label="Melding sluiten"
      >
        <IoCloseOutline className="text-lg" aria-hidden />
      </button>
    </div>
  );
}
