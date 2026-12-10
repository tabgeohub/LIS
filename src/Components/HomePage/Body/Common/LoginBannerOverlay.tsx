import { motion } from "framer-motion";
import type { MutableRefObject } from "react";
import { LoginBannerCard } from "./LoginBannerCard";
import type { LoginBannerTheme } from "./LoginBannerTheme";
import { lisFade, lisTransition } from "@helpers/motion/lisMotion";

const overlayVariants = {
  initial: lisFade.initial,
  animate: lisFade.animate,
  exit: { opacity: 0, transition: lisTransition },
};

export function LoginBannerOverlay(props: {
  theme: LoginBannerTheme;
  primaryBtnRef: MutableRefObject<HTMLButtonElement | null>;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={props.theme.title}
      className="fixed inset-0 z-50"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={overlayVariants}
    >
      <div className="absolute inset-0 bg-overlay" />
      <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]" />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <LoginBannerCard
          theme={props.theme}
          primaryBtnRef={props.primaryBtnRef}
        />
      </div>
    </motion.div>
  );
}
