import { useEffect, useState } from "react";
import LisIcon from "Components/HomePage/Head/Common/LisIcon";
import { LIS_MAP_CONTROL_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";

function fullscreenTarget(button: HTMLButtonElement): HTMLElement | null {
  return button.closest("[data-map-section]");
}

/** Real fullscreen on the map section. Hidden when the browser cannot do it. */
export function MapFullscreenButton() {
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);
  const supported = typeof document !== "undefined" && document.fullscreenEnabled !== false;

  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement?.matches("[data-map-section]")));
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (!document.fullscreenElement?.matches("[data-map-section]")) return;
      if (document.querySelector("[data-basemap-panel], [role='menu']")) return;
      void document.exitFullscreen().catch(() => setError(true));
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!supported) return null;

  const label = active ? "Volledig scherm sluiten" : "Volledig scherm";

  return (
    <>
    <button
      type="button"
      className="lis-chrome-icon-btn absolute right-3 top-3 z-10"
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={(event) => {
        const target = fullscreenTarget(event.currentTarget);
        if (!target) return;
        setError(false);
        if (document.fullscreenElement === target) {
          void document.exitFullscreen().catch(() => setError(true));
          return;
        }
        void target.requestFullscreen().catch(() => setError(true));
      }}
    >
      <LisIcon
        relativePath={LIS_MAP_CONTROL_ICONS.fullscreen}
        className="h-[18px] w-[18px]"
      />
    </button>
    {error && <div role="status" className="absolute right-3 top-24 z-20 max-w-[min(16rem,calc(100%-1.5rem))] rounded border border-border bg-white px-3 py-2 text-sm text-text">Volledig scherm is niet beschikbaar.</div>}
    </>
  );
}
