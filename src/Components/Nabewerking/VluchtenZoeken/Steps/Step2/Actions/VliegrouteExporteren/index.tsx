import { ActionType } from "../..";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { FinishedFlightPlanType } from "Types/finished_plans";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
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

  useEffect(() => {
    return () => {
      if (downloadInfo) {
        URL.revokeObjectURL(downloadInfo.url);
      }
    };
  }, [downloadInfo]);

  const content = useContent();

  const exportFlightPath = async (): Promise<void> => {
    if (!canExportFlightPath(selectedPlan)) return;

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
    }
  };

  const handleCopyLink = () => {
    if (downloadInfo?.url) {
      navigator.clipboard.writeText(downloadInfo.url);
      toast.success(
        content.nabewerking.vluchtenZoeken.step2.exportFlightPath.toasts
          .copySuccess
      );
    }
  };

  return (
    <div>
      {!downloadInfo && (
        <>
          <div className="text-sm text-gray-500">
            {content.nabewerking.vluchtenZoeken.step2.exportFlightPath.readyText.replace(
              "{vluchtnummer}",
              String(selectedPlan?.vluchtnummer)
            )}
          </div>

          <div className="mt-6 flex justify-end gap-x-2">
            <button
              type="button"
              onClick={() => {
                setAction("none");

                logAction({
                  message: "User clicked 'Previous' button",
                  step: "Second step - Export flight path",
                });
              }}
              className="secondary-button"
            >
              {content.common.vorige}
            </button>

            <button
              type="button"
              onClick={() => {
                exportFlightPath();

                logAction({
                  message: "User clicked 'Export flight path' button",
                  step: "Second step - Export flight path",
                });
              }}
              className="primary-button"
            >
              {
                content.nabewerking.vluchtenZoeken.step2.exportFlightPath
                  .buttons.export
              }
            </button>
          </div>
        </>
      )}

      {downloadInfo && (
        <div className="text-sm text-gray-500">
          <div>
            {
              content.nabewerking.vluchtenZoeken.step2.exportFlightPath
                .afterUploadInstruction
            }
          </div>
          <a
            href={downloadInfo.url}
            download={downloadInfo.filename}
            className="primary-button mt-lis-section inline-flex text-[12px] no-underline"
          >
            {
              content.nabewerking.vluchtenZoeken.step2.exportFlightPath
                .downloadLinkText
            }
          </a>

          <div className="mt-lis-row flex flex-wrap justify-end gap-x-lis-row gap-y-lis-row">
            <button
              type="button"
              onClick={() => {
                handleCopyLink();

                logAction({
                  message: "User clicked 'Copy link' button",
                  step: "Second step - Export flight path",
                });
              }}
              className="secondary-button"
            >
              {
                content.nabewerking.vluchtenZoeken.step2.exportFlightPath
                  .buttons.copyLink
              }
            </button>
            <button
              type="button"
              onClick={() => {
                setAction("none");

                logAction({
                  message: "User clicked 'Previous' button",
                  step: "Second step - Export flight path",
                });
              }}
              className="quiet-button"
            >
              {content.common.vorige}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
