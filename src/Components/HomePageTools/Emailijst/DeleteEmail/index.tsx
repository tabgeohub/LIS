import Modal from "Components/Common/Modal";
import Loading from "./Loading";
import { EmailType } from "Types";
import { useDeleteData } from "api-hooks/mutations";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { FiMail } from "react-icons/fi";

export default function DeleteEmailModal({
  open,
  setOpen,
  selectedEmail,
  refetch,
  onDeleted,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
  selectedEmail: EmailType;
  refetch: () => void;
  onDeleted: () => void;
}) {
  const logAction = useLogAction();

  const { deleteData, loading } = useDeleteData(`/emails`);

  const content = useContent();

  return (
    <Modal
      className={modalPanelChromeHostClass}
      unclosed={true}
      isOpen={open}
      setIsOpen={setOpen}
    >
      <div className="relative">
        <ConfirmModalChrome title={content.common.verwijderen} onClose={() => { if (!loading) setOpen(false); }}
          actions={<>
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setOpen(false);

              logAction({
                message: "User clicked 'Cancel' button",
                step: "Emailijst - Delete email",
              });
            }}
            className="quiet-button"
          >
            {content.common.annuleren}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => {
              deleteData({ id: selectedEmail.id, onSuccess: () => {
                setOpen(false);
                onDeleted();
                refetch();
              },});

              logAction({
                message: "User clicked 'Delete' button",
                step: "Emailijst - Delete email",
              });
            }}
            className="danger-button"
          >
            {content.common.verwijderen}
          </button>
          </>}>
          <p className="text-sm text-shell-text">{content.tools.emailijst.deleteModal.text}</p>
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-border bg-slate-50 p-3 text-sm text-shell-text">
            <FiMail className="size-5 shrink-0 text-primary" aria-hidden />
            <span className="break-all font-semibold">{selectedEmail.email}</span>
          </div>
        </ConfirmModalChrome>
        {loading && <Loading />}
      </div>
    </Modal>
  );
}
