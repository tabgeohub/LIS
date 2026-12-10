import { FiLogIn } from "react-icons/fi";
import type { MutableRefObject } from "react";
import type { LoginBannerTheme } from "./LoginBannerTheme";

export function LoginBannerCardBody(props: {
  theme: LoginBannerTheme;
  primaryBtnRef: MutableRefObject<HTMLButtonElement | null>;
}) {
  const { theme, primaryBtnRef } = props;

  return (
    <div className="space-y-4 bg-white px-6 py-6">
      {theme.branded ? (
        <div className="mx-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-control border border-border bg-white shadow-sm">
          <img
            src={`${window.location.origin}/logo.png`}
            alt="LIS"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white shadow-sm">
          <FiLogIn className={`h-5 w-5 ${theme.icon}`} aria-hidden />
        </div>
      )}

      <h2 className="text-center text-lg font-semibold text-text">
        {theme.title}
      </h2>
      <p className="text-center text-sm leading-6 text-text-muted">{theme.body}</p>

      <button
        type="button"
        ref={primaryBtnRef}
        onClick={theme.onClick}
        className={`inline-flex w-full items-center justify-center rounded-control px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors duration-theme focus-visible:outline-none focus-visible:ring-2 ${theme.button}`}
      >
        {theme.cta}
      </button>
    </div>
  );
}
