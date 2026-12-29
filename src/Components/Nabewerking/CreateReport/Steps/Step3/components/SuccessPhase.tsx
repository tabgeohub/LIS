import { FaCopy, FaDownload } from "react-icons/fa6";
import { useContent } from "hooks/useContent";
import type { DownloadInfo } from "../types";

interface SuccessPhaseProps {
  downloadInfo: DownloadInfo;
  isDownloading: boolean;
  onDirectDownload: () => void;
  onCopyLink: () => void;
}

export default function SuccessPhase({
  downloadInfo,
  isDownloading,
  onDirectDownload,
  onCopyLink,
}: SuccessPhaseProps) {
  const content = useContent();

  return (
    <div className="rounded-card border border-shell-border bg-white p-3">
      <p className="text-sm text-shell-label">
        {content.nabewerking.createReport.step3.done.instruction}
      </p>

      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={onDirectDownload}
          disabled={isDownloading}
          aria-busy={isDownloading}
          className={`primary-button min-h-11 w-full gap-2 !px-3 ${
            isDownloading ? "cursor-not-allowed opacity-70" : ""
          }`}
        >
          <span className="flex items-center gap-2">
            {isDownloading && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  strokeWidth="2"
                  opacity="0.25"
                />
                <path
                  d="M21 12a9 9 0 0 1-9 9"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
            {isDownloading
              ? content.nabewerking.createReport.step3.downloading
              : content.nabewerking.createReport.step3.done.downloadText}
          </span>
          {!isDownloading && <FaDownload />}
        </button>

        <button
          onClick={onCopyLink}
          disabled={!downloadInfo?.url}
          className={`secondary-button min-h-11 w-full gap-2 !px-3 ${
            !downloadInfo?.url ? "cursor-not-allowed opacity-50" : ""
          }`}
        >
          <span>
            {content.nabewerking.createReport.step3.done.buttons.copyLink}
          </span>
          <FaCopy />
        </button>
      </div>

    </div>
  );
}



