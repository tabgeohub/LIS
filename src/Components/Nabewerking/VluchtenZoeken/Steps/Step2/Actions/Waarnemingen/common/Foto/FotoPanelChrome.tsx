import LoadingBars from "Components/Common/LoadingBars";
import {
  AttachmentType,
  FinishedFlightPlanType,
  FinishedPointType,
} from "Types/finished_plans";
import CreateImageBtn from "./CreateImageBtn";

export function FotoPanelBackFooter(input: {
  vorigeLabel: string;
  onBack: () => void;
}) {
  return (
    <div className="absolute bottom-0 left-0 flex w-full items-center justify-end gap-x-lis-row border-t border-border bg-white px-lis-section py-lis-row">
      <button type="button" onClick={input.onBack} className="secondary-button">
        {input.vorigeLabel}
      </button>
    </div>
  );
}

export function FotoPanelActionsFooter(input: {
  vorigeLabel: string;
  onBack: () => void;
  setLoading: (value: boolean) => void;
  attachmentPoint: FinishedPointType;
  selectedPlan: FinishedFlightPlanType | null;
  fileInputId: string;
  onAttachmentsUpdated: (newAttachments: AttachmentType[]) => void;
}) {
  return (
    <div className="absolute bottom-0 left-0 flex w-full flex-wrap items-center justify-end gap-x-lis-row gap-y-lis-row border-t border-border bg-white px-lis-section py-lis-row">
      <CreateImageBtn
        setLoading={input.setLoading}
        attachmentPoint={input.attachmentPoint}
        selectedPlan={input.selectedPlan}
        fileInputId={input.fileInputId}
        onAttachmentsUpdated={input.onAttachmentsUpdated}
      />
      <button type="button" onClick={input.onBack} className="secondary-button">
        {input.vorigeLabel}
      </button>
    </div>
  );
}

export function FotoPanelLoadingOverlay() {
  return (
    <div className="absolute top-0 left-0 h-full w-full bg-white/40 backdrop-blur-sm z-10 flex items-center justify-center">
      <LoadingBars />
    </div>
  );
}
