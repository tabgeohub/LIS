import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { attachmentDisplayUrl } from "@helpers/arcgis/attachmentDisplayUrl";
import { useContent } from "hooks/useContent";
import type { AttachmentType } from "Types/finished_plans";

export default function FotoDeleteModal({
  attachments,
  attachmentId,
  deleting,
  onClose,
  onConfirm,
}: {
  attachments: AttachmentType[];
  attachmentId: number | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: (attachmentId: number) => void;
}) {
  const { common } = useContent();
  const index = attachments.findIndex((item) => item.id === attachmentId);
  const attachment = attachments[index];
  const close = () => {
    if (!deleting) onClose();
  };

  // Unmount with the photo, so the dialog never fades out empty.
  if (!attachment) return null;

  return (
    <Modal
      className={modalPanelChromeHostClass}
      layerClassName="z-[100001]"
      isOpen
      setIsOpen={close}
    >
      <ConfirmModalChrome
        title="Foto verwijderen"
        onClose={close}
        actions={
          <>
            <button
              type="button"
              onClick={() => onConfirm(attachment.id)}
              disabled={deleting}
              className="danger-button"
            >
              {common.verwijderen}
            </button>
            <button
              type="button"
              onClick={close}
              disabled={deleting}
              className="secondary-button"
            >
              {common.annuleren}
            </button>
          </>
        }
      >
        <div className="flex items-center gap-3">
          <img
            src={attachmentDisplayUrl(attachment.url)}
            alt=""
            className="size-20 shrink-0 rounded-control border border-border object-cover"
          />
          <div className="min-w-0 text-sm text-text">
            <p className="font-semibold tabular-nums">
              Foto {index + 1} van {attachments.length}
            </p>
            <p className="mt-1">
              Weet je zeker dat je deze foto wilt verwijderen? Dit kan niet
              ongedaan worden gemaakt.
            </p>
          </div>
        </div>
      </ConfirmModalChrome>
    </Modal>
  );
}
