import Modal from "Components/Common/Modal";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";

export default function CancelModal({
  isOpen,
  setIsOpen,
  handleCancel,
  handleSubmit,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  handleCancel: () => void;
  handleSubmit: () => void;
}) {
  const logAction = useLogAction();
  const content = useContent();

  return (
    <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
      <h3 className="text-base font-semibold text-text">
        {content.common.cancelModal.title}?
      </h3>
      <p className="mt-2 text-sm leading-6 text-text-muted">
        {content.common.cancelModal.message}
      </p>
      <div className="mt-5 flex items-center justify-end gap-x-2">
        <button
          type="button"
          className="primary-button"
          onClick={() => {
            handleSubmit();
            logAction({
              message: "User clicked 'Confirm' button",
              step: "Cancel modal",
            });
          }}
        >
          {content.common.confirm}
        </button>

        <button
          type="button"
          className="danger-button"
          onClick={() => {
            handleCancel();
            logAction({
              message: "User clicked 'Close' button",
              step: "Cancel modal",
            });
          }}
        >
          {content.common.close}
        </button>
      </div>
    </Modal>
  );
}
