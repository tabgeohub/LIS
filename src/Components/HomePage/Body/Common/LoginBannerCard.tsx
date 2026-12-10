import { motion } from "framer-motion";
import type { MutableRefObject } from "react";
import type { LoginBannerTheme } from "./LoginBannerTheme";
import { LoginBannerCardBody } from "./LoginBannerCardBody";
import { lisFadeUp } from "@helpers/motion/lisMotion";

export function LoginBannerCard(props: {
  theme: LoginBannerTheme;
  primaryBtnRef: MutableRefObject<HTMLButtonElement | null>;
}) {
  const { theme, primaryBtnRef } = props;
  return (
    <motion.div
      {...lisFadeUp}
      className={`w-full max-w-md overflow-hidden rounded-panel border border-border bg-white shadow-jubilation ring-1 ${theme.ring}`}
    >
      <div className={`h-1.5 w-full ${theme.bar}`} />
      <LoginBannerCardBody theme={theme} primaryBtnRef={primaryBtnRef} />
    </motion.div>
  );
}
