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
    <div className="flex shrink-0 items-center justify-start gap-2 border-t border-border bg-white p-3">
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
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-white p-3">
      <button type="button" onClick={input.onBack} className="secondary-button">
        {input.vorigeLabel}
      </button>
      <CreateImageBtn
        setLoading={input.setLoading}
        attachmentPoint={input.attachmentPoint}
        selectedPlan={input.selectedPlan}
        fileInputId={input.fileInputId}
        onAttachmentsUpdated={input.onAttachmentsUpdated}
      />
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
