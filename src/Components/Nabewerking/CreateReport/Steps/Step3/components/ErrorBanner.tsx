interface ErrorBannerProps {
  errorMsg: string | null;
}

export default function ErrorBanner({ errorMsg }: ErrorBannerProps) {
  if (!errorMsg) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="mb-3 w-full rounded-card border border-shell-danger-border bg-danger/10 px-3 py-2 text-sm text-shell-danger"
    >
      {errorMsg}
    </div>
  );
}
