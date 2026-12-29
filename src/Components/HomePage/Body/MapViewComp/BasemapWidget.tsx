import { useEffect, useRef, useState } from "react";
import { useSelectedBasemapState } from "hooks/kaartlagen/useBasemapStore";
import { BASEMAP_LABELS, BASEMAP_THUMBNAILS } from "./basemapWidgetMeta";
import { BasemapWidgetPanel } from "./BasemapWidgetPanel";
import { mapChipButtonClass } from "./mapChromeStyles";

function useCloseOnEscape(open: boolean, setOpen: (open: boolean) => void, buttonRef: React.RefObject<HTMLButtonElement>) {
  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        e.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open, setOpen, buttonRef]);
}

export default function BasemapWidget() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [mapHeight, setMapHeight] = useState(400);
  const [mapWidth, setMapWidth] = useState(400);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const { basemap } = useSelectedBasemapState();
  const key = basemap as keyof typeof BASEMAP_THUMBNAILS;
  useCloseOnEscape(open, setOpen, buttonRef);
  useEffect(() => {
    setThumbnailFailed(false);
  }, [basemap]);
  useEffect(() => {
    const element = buttonRef.current?.closest(".mapView");
    if (!element) return;
    const update = () => { setMapHeight(element.clientHeight); setMapWidth(element.clientWidth); };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);

  const label = BASEMAP_LABELS[key] ?? "Ondergrond";
  const thumbnail =
    BASEMAP_THUMBNAILS[key] ?? "/basemaps/topo-vector.png";

  return (
    <div className={`absolute bottom-8 z-[10] flex items-end gap-1.5 ${mapHeight <= 220 ? "left-16" : "left-6"}`}>
      <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${mapChipButtonClass} ${open ? "border-primary bg-shell-selected" : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Achtergrondkaart: ${label}`}
        title={label}
      >
        {thumbnailFailed ? <span aria-hidden="true" className="text-xs font-semibold">Kaart</span> : <img
          src={thumbnail}
          alt={label}
          className="h-8 w-8 rounded-[4px] border border-shell-border object-cover"
          draggable={false}
          onError={() => setThumbnailFailed(true)}
        />}
      </button>
      <BasemapWidgetPanel
        open={open}
        panelRef={panelRef}
        onClose={() => setOpen(false)}
        maxHeight={Math.max(48, mapHeight - 80)}
        maxWidth={Math.max(80, mapWidth - (mapHeight <= 220 ? 72 : 32))}
      />
      </div>
    </div>
  );
}
