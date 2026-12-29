import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import WizardLoadingOverlay from "Components/Common/Wizard/WizardLoadingOverlay";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";

type DeleteConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName: string;
  loading: boolean;
};

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  userName,
  loading,
}: DeleteConfirmModalProps) {
  return (
    <Modal
      className={modalPanelChromeHostClass}
      isOpen={isOpen}
      setIsOpen={(open) => {
        if (!open) onClose();
      }}
    >
      <ConfirmModalChrome
        title="Delete User"
        closeLabel="Close"
        onClose={onClose}
        actions={
          <>
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="danger-button"
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="secondary-button"
            >
              Cancel
            </button>
          </>
        }
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-danger/10">
            <svg
              className="h-6 w-6 text-danger"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <p className="text-sm text-text-muted">
            Are you sure you want to delete user{" "}
            <span className="font-medium text-text">{userName}</span>? This
            action cannot be undone.
          </p>
        </div>
      </ConfirmModalChrome>
      <WizardLoadingOverlay show={loading} />
    </Modal>
  );
}
