import { ActionType } from "../..";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import FlightPlanSummary from "Components/Common/FlightPlanSummary";
import { FiCheckCircle, FiCopy, FiDownload, FiMap } from "react-icons/fi";
import {
  buildFlightPathZipBlob,
  uploadFlightPathZip,
} from "./exportFlightPathZip";

function canExportFlightPath(
  plan: FinishedFlightPlanType | null | undefined
): plan is FinishedFlightPlanType {
  if (!plan) return false;
  if (plan.path == null) return false;
  if (plan.path.length === 0) {
    console.error("No flight path data available.");
    return false;
  }
  return true;
}

export default function VliegrouteExporteren({
  setAction,
}: {
  setAction: (value: ActionType) => void;
}) {
  const logAction = useLogAction();

  const { selectedPlan } = useFinishedPlansState();

  const [downloadInfo, setDownloadInfo] = useState<{
    url: string;
    filename: string;
  } | null>(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    return () => {
      if (downloadInfo) {
        URL.revokeObjectURL(downloadInfo.url);
      }
    };
  }, [downloadInfo]);

  const content = useContent();

  const exportFlightPath = async (): Promise<void> => {
    if (exporting || !canExportFlightPath(selectedPlan)) return;

    setExporting(true);
    try {
      const { blob, filename } = await buildFlightPathZipBlob(
        selectedPlan as FinishedFlightPlanType
      );
      const result = await uploadFlightPathZip({ blob, filename });
      setDownloadInfo(result);
    } catch {
      toast.error(
        content.nabewerking.vluchtenZoeken.step2.exportFlightPath.toasts
          .uploadFailed
      );
    } finally {
      setExporting(false);
    }
  };

  const handleCopyLink = async () => {
    if (downloadInfo?.url) {
      try {
        await navigator.clipboard.writeText(downloadInfo.url);
        toast.success(exportText.toasts.copySuccess);
      } catch {
        toast.error("Het kopiëren van de link is mislukt.");
      }
    }
  };

  const exportText = content.nabewerking.vluchtenZoeken.step2.exportFlightPath;
  const hasPath = Boolean(selectedPlan?.path?.length);
  const goBack = () => {
    setAction("none");
    logAction({
      message: "User clicked 'Previous' button",
      step: "Second step - Export flight path",
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
        {selectedPlan && (
          <div className="flight-plan-card p-3">
            <FlightPlanSummary plan={{ ...selectedPlan, omschrijving: "", hoofdthema: "", aanvullende: "" }} />
          </div>
        )}
        <section className="rounded-card border border-shell-border bg-white p-3">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary-muted text-primary">
              {downloadInfo ? <FiCheckCircle className="size-5" aria-hidden /> : <FiMap className="size-5" aria-hidden />}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-shell-text">{exportText.buttons.export}</h3>
              <p className="mt-1 break-words text-sm text-shell-label" role="status">
                {exporting
                  ? "Bezig met exporteren..."
                  : downloadInfo
                    ? exportText.readyText.replace("{vluchtnummer}", selectedPlan?.vluchtnummer ?? "") + " " + exportText.afterUploadInstruction
                    : hasPath
                      ? "Exporteer de gevlogen route als ZIP-bestand."
                      : exportText.errors.noPath}
              </p>
            </div>
          </div>
          {downloadInfo && (
            <div className="mt-4 flex flex-col gap-2">
              <a href={downloadInfo.url} download={downloadInfo.filename}
                className="primary-button min-h-11 gap-2 text-center no-underline">
                <FiDownload className="size-5 shrink-0" aria-hidden />
                <span className="break-words">{exportText.downloadLinkText}</span>
              </a>
            <button
              type="button"
              onClick={() => {
                void handleCopyLink();

                logAction({
                  message: "User clicked 'Copy link' button",
                  step: "Second step - Export flight path",
                });
              }}
              className="secondary-button min-h-11 gap-2"
            >
              <FiCopy className="size-5 shrink-0" aria-hidden />
              {exportText.buttons.copyLink}
            </button>
            </div>
          )}
        </section>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-white p-3">
        <button type="button" onClick={goBack} className="secondary-button">
          {content.common.vorige}
        </button>
        {!downloadInfo && (
          <button type="button" disabled={!hasPath || exporting} aria-busy={exporting}
            className="primary-button gap-2" onClick={() => {
              void exportFlightPath();
              logAction({ message: "User clicked 'Export flight path' button", step: "Second step - Export flight path" });
            }}>
            <FiDownload className="size-5 shrink-0" aria-hidden />
            {exportText.buttons.export}
          </button>
        )}
      </div>
    </div>
  );
}
