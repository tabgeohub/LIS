import LoadingBars from "Components/Common/LoadingBars";
import { useContent } from "hooks/useContent";
import { useCreateReportState } from "Components/Nabewerking/CreateReport/state/useCreateReportState";

interface LoadingPhaseProps {
  zippingStatus: string;
  isPreparingLink: boolean;
}

export default function LoadingPhase({
  zippingStatus,
  isPreparingLink,
}: LoadingPhaseProps) {
  const content = useContent();
  const { setStep, setZippingStatus } = useCreateReportState();

  if (zippingStatus.startsWith("error:")) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-card border border-shell-border bg-white p-4 text-center">
        <p className="text-sm font-medium text-shell-danger">
          Rapport genereren mislukt
        </p>
        <p className="text-sm text-shell-label">{zippingStatus.slice(6)}</p>
        <button
          type="button"
          className="secondary-button self-start"
          onClick={() => {
            setZippingStatus("");
            setStep(2);
          }}
        >
          {content.common.vorige}
        </button>
      </div>
    );
  }

  if (zippingStatus !== "finish.") {
    return (
      <div role="status" className="flex flex-col items-center rounded-card border border-shell-border bg-white p-4 text-center">
        <p className="mb-2 text-sm font-medium">{zippingStatus}</p>
        <LoadingBars />
        <p className="mt-2 text-sm text-shell-label">
          {content?.nabewerking?.createReport?.step3?.progressHint}
        </p>
      </div>
    );
  }

  if (isPreparingLink) {
    return (
      <div role="status" className="flex flex-col items-center rounded-card border border-shell-border bg-white p-4 text-center">
        <p className="mb-2 text-sm font-medium">
          {content.nabewerking.createReport.step3.preparingLink}
        </p>
        <LoadingBars />
        <p className="mt-2 text-sm text-shell-label">
          {content?.nabewerking?.createReport?.step3?.uploadingHint}
        </p>
      </div>
    );
  }

  return null;
}
