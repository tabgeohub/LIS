import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { useAuth } from "hooks/zustand/ui";
import Modal from "Components/Common/Modal";
import ConfirmModalChrome from "Components/Common/ConfirmModalChrome";
import { modalPanelChromeHostClass } from "Components/Common/modalStyles";
import { useContent } from "hooks/useContent";
import useLogAction from "hooks/useLogAction";
import { usePointsStore } from "hooks/features";
import { FiLogOut } from "react-icons/fi";

export default function LogoutModal({
  isOpen,
  setIsOpen,
  setOpenList,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  setOpenList: (value: boolean) => void;
}) {
  const logAction = useLogAction();

  const { setUser } = useAuth();
  const { setPoints } = usePointsStore();

  const content = useContent();
  const modal = content.layout.login.logOutModal;

  function closeModal() {
    setIsOpen(false);
  }

  async function logout() {
    setUser({ user_id: 0, user_name: "", role: "" });
    setPoints([]);
    setIsOpen(false);
    setOpenList(false);

    const res = await fetch(`${getBackEndUrl()}/auth/logout`, {
      method: "POST",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    await res.json();
  }

  return (
    <Modal
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      className={modalPanelChromeHostClass}
    >
      <ConfirmModalChrome
        title={modal.title}
        onClose={closeModal}
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                closeModal();
                logAction({
                  message: "User clicked 'Cancel' button",
                  step: "Logout modal",
                });
              }}
              className="secondary-button"
            >
              {modal.annuleren}
            </button>
            <button type="button" onClick={logout} className="danger-button">
              {modal.uitloggen}
            </button>
          </>
        }
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="mb-4 flex size-12 items-center justify-center rounded-full bg-danger/10 text-danger"
            aria-hidden
          >
            <FiLogOut className="size-6" />
          </div>
          <p className="text-sm leading-6 text-text">{modal.body}</p>
        </div>
      </ConfirmModalChrome>
    </Modal>
  );
}
