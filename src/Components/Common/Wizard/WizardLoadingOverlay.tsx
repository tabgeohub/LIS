import LoadingBars from "Components/Common/LoadingBars";

type WizardLoadingOverlayProps = {
  show: boolean;
  variant?: "simple" | "stacked" | "offset";
  /** Optional status text shown under the spinner (simple variant). */
  message?: string;
};

export default function WizardLoadingOverlay({
  show,
  variant = "simple",
  message,
}: WizardLoadingOverlayProps) {
  if (!show) {
    return null;
  }

  if (variant === "stacked") {
    return (
      <div className="absolute left-0 top-0 h-full w-full">
        <div className="relative h-full w-full">
          <div className="absolute left-0 top-0 z-10 h-full w-full bg-overlay/80" />
          <div className="absolute left-1/2 top-[30%] z-20 -translate-x-1/2 rounded-panel border border-border bg-white px-6 py-4 shadow-jubilation">
            <LoadingBars />
            {message ? (
              <p className="mt-2 text-center text-sm text-text-muted">{message}</p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "offset") {
    return (
      <div className="absolute left-0 top-10 z-10 flex h-full w-full items-center justify-center bg-surface/70">
        <LoadingBars />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface/70">
      <LoadingBars />
      {message ? (
        <p className="mt-2 text-sm text-text-muted">{message}</p>
      ) : null}
    </div>
  );
}
