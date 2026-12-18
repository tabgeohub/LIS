import { motion, AnimatePresence } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import useFeatureLayerPopup from "hooks/hover-click/useFeatureLayerPopup";
import { useEffect, useState } from "react";
import {
  buildPopupDisplayAttributes,
  resolvePopupPosition,
} from "./featureLayerPopupFormatting";
import {
  mapFloatingPanelClass,
  mapPopupCloseClass,
  mapPopupHeaderClass,
} from "../../MapViewComp/mapChromeStyles";
import { lisFadeUp } from "@helpers/motion/lisMotion";
import { useMapViewState } from "hooks/zustand/ui";

export default function FeatureLayerPopup() {
  const { popupData, closePopup } = useFeatureLayerPopup();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const mapView = useMapViewState((state) => state.mapView);
  const [bounds, setBounds] = useState({ width: 400, height: 500 });

  useEffect(() => {
    const container = mapView?.container;
    if (!(container instanceof HTMLElement)) return;
    const update = () => setBounds({ width: container.clientWidth, height: container.clientHeight });
    const observer = new ResizeObserver(update);
    observer.observe(container);
    update();
    return () => observer.disconnect();
  }, [mapView]);

  useEffect(() => {
    if (!popupData) return;

    setPosition(resolvePopupPosition(popupData.screenPoint));
  }, [popupData]);

  if (!popupData) {
    return null;
  }

  const displayAttributes = buildPopupDisplayAttributes(popupData.attributes);

  return (
    <AnimatePresence>
      <motion.div
        {...lisFadeUp}
        className={`absolute z-[10000] flex flex-col ${mapFloatingPanelClass}`}
        style={{
          width: Math.min(400, Math.max(0, bounds.width - 16)),
          maxHeight: Math.max(0, bounds.height - 16),
          left: Math.max(8, Math.min(position.x, bounds.width - Math.min(400, Math.max(0, bounds.width - 16)) - 8)),
          top: Math.max(8, Math.min(position.y, bounds.height - 56)),
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={mapPopupHeaderClass}>
          <h2 className="text-sm font-semibold text-text">
            {popupData.layerTitle}
          </h2>
          <button
            type="button"
            onClick={closePopup}
            className={mapPopupCloseClass}
            aria-label="Sluiten"
          >
            <IoCloseOutline className="text-lg" aria-hidden />
          </button>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto p-3">
          {displayAttributes.length === 0 ? (
            <p className="text-sm text-text-muted">
              Geen attributen beschikbaar
            </p>
          ) : (
            <div className="space-y-1">
              {displayAttributes.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-2 gap-3 border-b border-border/60 py-1.5 last:border-b-0"
                >
                  <span className="text-xs font-medium text-text-muted">
                    {item.label}:
                  </span>
                  <span className="break-words text-xs text-text">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
