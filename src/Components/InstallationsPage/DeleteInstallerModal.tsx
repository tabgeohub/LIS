import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import type { InstallerMeta } from "Types/installer";

type DeleteInstallerModalProps = {
  isOpen: boolean;
  installer: InstallerMeta | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteInstallerModal({
  isOpen,
  installer,
  deleting,
  onClose,
  onConfirm,
}: DeleteInstallerModalProps) {
  const close = () => {
    if (!deleting) onClose();
  };

  // Unmount with the installer, so the dialog never fades out without a name.
  if (!installer) return null;

  return (
    <Modal
      className={modalPanelChromeHostClass}
      isOpen={isOpen}
      setIsOpen={close}
    >
      <ConfirmModalChrome
        title="Delete installer"
        closeLabel="Close"
        onClose={close}
        actions={
          <>
            <button
              type="button"
              onClick={onConfirm}
              disabled={deleting}
              className="danger-button"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
            <button
              type="button"
              onClick={close}
              disabled={deleting}
              className="secondary-button"
            >
              Cancel
            </button>
          </>
        }
      >
        <p className="break-words text-sm text-text">
          Are you sure you want to delete{" "}
          <strong>{installer.originalName}</strong>
          {installer.version ? ` (version ${installer.version})` : ""}? This
          action cannot be undone.
        </p>
      </ConfirmModalChrome>
    </Modal>
  );
}
