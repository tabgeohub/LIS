import ImageGallery from "Components/Common/ImageGallery";
import { MdLocationOn } from "react-icons/md";
import { attachmentDisplayUrl } from "@helpers/arcgis/attachmentDisplayUrl";
import { AttachmentType } from "Types/finished_plans";
import FotoDeleteModal from "./FotoDeleteModal";
import FotoEmptyState from "./FotoEmptyState";
import { restoreFotoFocus } from "./restoreFotoFocus";
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

export default function FotoAttachmentGrid(input: {
  validAttachments: AttachmentType[];
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  deleting: boolean;
  onDelete: (attachmentId: number) => Promise<void>;
  onShowLocation: (location: string | null | undefined) => void;
}) {
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const photoCount = input.validAttachments.length;

  // The last photo leaves the list only after the viewer has closed, so this
  // also runs when the count changes.
  useEffect(() => {
    if (input.isOpen) return;
    // Wait until the closing dialog has released focus.
    const timer = setTimeout(() => {
      triggerRef.current = restoreFotoFocus({
        panel: panelRef.current,
        trigger: triggerRef.current,
        activeIndex: input.activeIndex,
      });
    });
    return () => clearTimeout(timer);
  }, [input.isOpen, input.activeIndex, photoCount]);

  if (photoCount === 0) {
    return (
      <div ref={panelRef} tabIndex={-1} className="focus:outline-none">
        <FotoEmptyState />
      </div>
    );
  }

  return (
    <div ref={panelRef} className="grid grid-cols-2 gap-3 bg-slate-50 p-3">
      {input.validAttachments
        .map((attachment, index) => (
          <div key={attachment.id} className="overflow-hidden rounded-lg border border-border bg-white">
            <button
              type="button"
              data-foto-open
              aria-label={`Foto ${index + 1} openen`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                input.setActiveIndex(index);
                input.setIsOpen(true);
              }}
              className="block w-full overflow-hidden bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
            >
              <img src={attachmentDisplayUrl(attachment.url)} alt=""
                className="aspect-square w-full object-cover transition-opacity hover:opacity-90" />
            </button>
            <div className="flex min-h-11 items-center justify-between gap-1 px-3 py-1">
              <span className="text-sm font-medium text-shell-text">Foto {index + 1}</span>
            {attachment.location && (
              <button
                type="button"
                onClick={() => input.onShowLocation(attachment.location)}
                className="grid size-9 shrink-0 place-items-center rounded-control text-primary hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                title="Toon locatie op kaart"
                aria-label={`Toon locatie op kaart, foto ${index + 1}`}
              >
                <MdLocationOn className="size-5" aria-hidden />
              </button>
            )}
            </div>
          </div>
        ))}

      <ImageGallery
        isOpen={input.isOpen}
        setIsOpen={input.setIsOpen}
        attachments={input.validAttachments}
        activeIndex={input.activeIndex}
        setActiveIndex={input.setActiveIndex}
        onDelete={setPendingDeleteId}
        onShowLocation={input.onShowLocation}
      />

      <FotoDeleteModal
        attachments={input.validAttachments}
        attachmentId={pendingDeleteId}
        deleting={input.deleting}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={async (attachmentId) => {
          await input.onDelete(attachmentId);
          setPendingDeleteId(null);
        }}
      />
    </div>
  );
}
