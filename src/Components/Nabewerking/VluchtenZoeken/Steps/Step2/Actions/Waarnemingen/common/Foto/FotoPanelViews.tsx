import {
  AttachmentType,
  FinishedFlightPlanType,
  FinishedPointType,
} from "Types/finished_plans";
import FotoEmptyState from "./FotoEmptyState";
import FotoAttachmentGrid from "./FotoAttachmentGrid";
import {
  FotoPanelActionsFooter,
  FotoPanelBackFooter,
  FotoPanelLoadingOverlay,
} from "./FotoPanelChrome";
import type { Dispatch, SetStateAction } from "react";

type FotoPanelModel = {
  content: { common: { vorige: string } };
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  loading: boolean;
  setLoading: (value: boolean) => void;
  validAttachments: AttachmentType[];
  handleNavigateToLocation: (location: string | null | undefined) => void;
  deleteImage: (attachmentId: number) => Promise<void>;
};

export function FotoPanelEmptyView(input: {
  model: FotoPanelModel;
  onBack: () => void;
}) {
  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div className="border-b border-border px-3 py-3 text-sm font-semibold text-shell-text">Foto's</div>
      <div className="min-h-0 flex-1 overflow-y-auto"><FotoEmptyState /></div>
      <FotoPanelBackFooter
        vorigeLabel={input.model.content.common.vorige}
        onBack={input.onBack}
      />
    </div>
  );
}

export function FotoPanelFilledView(input: {
  model: FotoPanelModel;
  onBack: () => void;
  attachmentPoint: FinishedPointType;
  selectedPlan: FinishedFlightPlanType | null;
  fileInputId: string;
  onAttachmentsUpdated: (newAttachments: AttachmentType[]) => void;
}) {
  const { model } = input;
  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-3 py-3 text-sm text-shell-text">
        <h3 className="font-semibold">Foto's</h3>
        <span className="text-sm text-shell-label">{model.validAttachments.length}</span>
      </div>
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        <FotoAttachmentGrid
          validAttachments={model.validAttachments}
          isOpen={model.isOpen}
          setIsOpen={model.setIsOpen}
          activeIndex={model.activeIndex}
          setActiveIndex={model.setActiveIndex}
          deleting={model.loading}
          onDelete={model.deleteImage}
          onShowLocation={model.handleNavigateToLocation}
        />
      </div>
      <FotoPanelActionsFooter
        vorigeLabel={model.content.common.vorige}
        onBack={input.onBack}
        setLoading={model.setLoading}
        attachmentPoint={input.attachmentPoint}
        selectedPlan={input.selectedPlan}
        fileInputId={input.fileInputId}
        onAttachmentsUpdated={input.onAttachmentsUpdated}
      />
      {model.loading && <FotoPanelLoadingOverlay />}
    </div>
  );
}
