import { useEffect, useState } from "react";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import { LIS_MAP_CONTROL_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";

function fullscreenTarget(button: HTMLButtonElement): HTMLElement | null {
  return button.closest("[data-map-section]");
}

/** Real fullscreen on the map section. Hidden when the browser cannot do it. */
export function MapFullscreenButton() {
  const [active, setActive] = useState(false);
  const supported = typeof document !== "undefined" && document.fullscreenEnabled !== false;

  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  if (!supported) return null;

  const label = active ? "Volledig scherm sluiten" : "Volledig scherm";

  return (
    <button
      type="button"
      className="lis-chrome-icon-btn absolute right-3 top-3 z-10"
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={(event) => {
        const target = fullscreenTarget(event.currentTarget);
        if (!target) return;
        if (document.fullscreenElement) {
          void document.exitFullscreen();
          return;
        }
        void target.requestFullscreen();
      }}
    >
      <LisIcon
        relativePath={LIS_MAP_CONTROL_ICONS.fullscreen}
        className="h-[18px] w-[18px]"
      />
    </button>
  );
}
