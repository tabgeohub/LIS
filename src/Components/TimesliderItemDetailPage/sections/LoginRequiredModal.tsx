import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiLogIn } from "react-icons/fi";
import { useContent } from "hooks/useContent";
import { getKeycloakLoginUrlWithReturn } from "@helpers/auth/getLoginUrlWithReturn";
import { lisFade, lisFadeUp } from "@helpers/motion/lisMotion";

type Props = {
  open: boolean;
};

export default function LoginRequiredModal({ open }: Props) {
  const content = useContent();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const goToLogin = () => {
    window.location.href = getKeycloakLoginUrlWithReturn(
      `${window.location.pathname}${window.location.search}`
    );
  };

  const title = content.layout.login.notLoggedInWarning.title;
  const body = content.layout.login.notLoggedInWarning.body;
  const cta = content.layout.login.notLoggedInWarning.cta;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="timeslider-login-modal-title"
          className="fixed inset-0 z-[100]"
          {...lisFade}
        >
          <div className="absolute inset-0 bg-overlay" aria-hidden />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
            <motion.div
              {...lisFadeUp}
              className="pointer-events-auto w-full max-w-md rounded-panel border border-border bg-white shadow-jubilation"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-1.5 w-full rounded-t-panel bg-primary" />
              <div className="px-6 py-6">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-muted">
                  <FiLogIn className="h-6 w-6 text-primary" />
                </div>
                <h2
                  id="timeslider-login-modal-title"
                  className="text-center text-lg font-semibold text-text"
                >
                  {title}
                </h2>
                <p className="mt-2 text-center text-sm leading-6 text-text-muted">
                  {body}
                </p>
                <p className="mt-2 text-center text-xs text-text-muted">
                  {content.layout.login.notLoggedInWarning.afterLoginReturnHint}
                </p>
                <button
                  type="button"
                  onClick={goToLogin}
                  className="primary-button mt-6 w-full"
                >
                  {cta}
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
