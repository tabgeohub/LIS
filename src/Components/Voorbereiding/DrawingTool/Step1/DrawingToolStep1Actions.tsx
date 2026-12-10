import ClearButton from "./ClearButton";
import ConfirmButton from "./ConfirmButton";
import { motion } from "framer-motion";
import type { useDrawingToolStep1Model } from "./useDrawingToolStep1Model";
import { lisFadeUp } from "@helpers/motion/lisMotion";

export function DrawingToolStep1Actions({
  model,
}: {
  model: ReturnType<typeof useDrawingToolStep1Model>;
}) {
  return (
    <motion.div
      {...lisFadeUp}
      className="mt-4 flex justify-end gap-2"
    >
      <ClearButton onClear={model.handleClear} hasGraphics={model.hasGraphics} />
      <ConfirmButton
        graphicsLayer={model.graphicsLayer}
        hasGraphics={model.hasGraphics}
      />
      <button
        type="button"
        onClick={model.handleCancel}
        className="cursor-pointer rounded-control bg-text-muted px-3 py-2 text-xs font-semibold text-white transition-colors duration-theme ease-theme hover:bg-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {model.content.common.annuleren}
      </button>
    </motion.div>
  );
}
