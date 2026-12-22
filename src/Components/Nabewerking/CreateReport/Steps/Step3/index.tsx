/* eslint-disable react-hooks/exhaustive-deps */
import { useCreateReportState } from "Components/Nabewerking/CreateReport/state/useCreateReportState";
import { useUploadZip } from "./hooks/useUploadZip";
import { useCopyLink } from "./hooks/useCopyLink";
import { useDirectDownload } from "./hooks/useDirectDownload";
import ErrorBanner from "./components/ErrorBanner";
import LoadingPhase from "./components/LoadingPhase";
import SuccessPhase from "./components/SuccessPhase";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";

export default function Step3() {
  const { zippingStatus, setStep } = useCreateReportState();
  const content = useContent();
  const logAction = useLogAction();

  const {
    downloadInfo,
    isUploading,
    errorMsg,
    setErrorMsg,
    fail,
  } = useUploadZip();

  const { handleCopyLink } = useCopyLink({ downloadInfo, setErrorMsg, fail });
  const { handleDirectDownload, isDownloading } = useDirectDownload({
    downloadInfo,
    setErrorMsg,
    fail,
  });

  // Show "preparing link" only when zipping is done, we started uploading, and no link yet
  const isPreparingLink =
    zippingStatus === "finish." && isUploading && !downloadInfo && !errorMsg;

  return (
    <ScrollButtonsLayout className="observation-layout" buttons={
      errorMsg ? (
        <button type="button" className="secondary-button mr-auto" onClick={() => setStep(2)}>
          {content.common.vorige}
        </button>
      ) : zippingStatus === "finish." && downloadInfo ? (
        <button type="button" className="quiet-button" onClick={() => {
          setStep(2);
          logAction({ message: "User clicked 'Previous' button", step: "Third step" });
        }}>
          {content.nabewerking.createReport.step3.done.buttons.close}
        </button>
      ) : null
    }>
    <div className="p-3">
      <ErrorBanner errorMsg={errorMsg} />

      {!errorMsg && (
        <>
          <LoadingPhase
            zippingStatus={zippingStatus}
            isPreparingLink={isPreparingLink}
          />

          {zippingStatus === "finish." && downloadInfo && (
            <SuccessPhase
              downloadInfo={downloadInfo}
              isDownloading={isDownloading}
              onDirectDownload={handleDirectDownload}
              onCopyLink={handleCopyLink}
            />
          )}
        </>
      )}
    </div>
    </ScrollButtonsLayout>
  );
}
