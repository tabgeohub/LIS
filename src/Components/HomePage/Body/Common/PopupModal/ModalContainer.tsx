import { AnimatePresence, motion } from "framer-motion";
import { lisFade } from "@helpers/motion/lisMotion";

export default function ModalContainer({
  openModal,
  children,
}: {
  openModal: boolean;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {openModal && (
        <motion.div {...lisFade}>
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-10 top-2 z-10 min-w-[350px] max-w-[450px] overflow-hidden rounded-panel border border-border bg-white px-lis-section py-lis-row text-text shadow-jubilation transition-colors duration-theme"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
