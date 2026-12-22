import { useAuth } from "hooks/zustand/ui";
import { useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import UserList from "./UserList";
import useLogAction from "hooks/useLogAction";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";

export default function Users() {
  const logAction = useLogAction();

  const [openList, setOpenList] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { user } = useAuth();

  const handleLogin = () => {
    logAction({
      message: "User clicked 'Log in'",
    });

    window.location.href = `${getBackEndUrl()}/auth/login`;
  };

  return (
    <div className="relative flex items-center">
      {user.user_id === 0 ? (
        <button
          type="button"
          onClick={handleLogin}
          className="rounded-control bg-primary px-4 py-1.5 text-sm font-semibold text-white shadow-jubilation transition-all duration-theme hover:bg-primary-hover hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1"
        >
          Inloggen
        </button>
      ) : (
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={openList}
          aria-haspopup="dialog"
          onClick={(e) => {
            e.stopPropagation();
            setOpenList((open) => !open);

            logAction({
              message: "User clicked 'User' icon",
              step: "Users",
            });
          }}
          className="rounded-full bg-primary p-1.5 text-white shadow-jubilation transition-all duration-theme hover:bg-primary-hover hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1"
        >
          <FaUser className="text-lg" aria-hidden />
          <span className="sr-only">Gebruikersmenu</span>
        </button>
      )}

      <UserList isOpen={openList} setIsOpen={setOpenList} triggerRef={menuButtonRef} />
    </div>
  );
}
