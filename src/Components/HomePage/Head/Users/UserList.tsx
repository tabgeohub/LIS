import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useAuth } from "hooks/zustand/ui";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";
import LogoutModal from "./LogoutModal";
import DisplayScaleControl from "./DisplayScaleControl";
import { useLocation } from "react-router-dom";
import useLogAction from "hooks/useLogAction";
import { lisFade, lisFadeDown } from "@helpers/motion/lisMotion";
import { FiGrid, FiLogOut, FiPackage } from "react-icons/fi";
import type { IconType } from "react-icons";
import { classNames } from "helpers/dom/classNames";

const menuItemBaseClass =
  "flex w-full items-center gap-x-2.5 px-4 py-2.5 text-left text-sm font-medium transition-colors duration-theme focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40";

function MenuLink({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: IconType;
}) {
  return (
    <a
      href={href}
      className={classNames(
        menuItemBaseClass,
        "text-primary hover:bg-primary-muted focus-visible:bg-primary-muted"
      )}
    >
      <Icon className="size-4 shrink-0 text-primary" aria-hidden />
      <span className="capitalize">{label}</span>
    </a>
  );
}

export default function UserList({
  isOpen,
  setIsOpen,
  triggerRef,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}) {
  const logAction = useLogAction();

  const { user } = useAuth();
  const regios = useConstSelectOptions("regios");

  const userListRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const [openLogoutModal, setOpenLogoutModal] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userListRef.current &&
        !userListRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      triggerRef?.current?.focus();
    }

    if (isOpen) {
      userListRef.current?.focus();
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  function getRegioName(regioId: string) {
    if (regioId.split(" ")[0] === "RWS") {
      return regios.find(
        (regio) => regio.value.split(" ")[1] === regioId.split(" ")[1]
      )?.label;
    } else if (regioId.split(" ")[0] === "EXT") {
      return regios
        .find((regio) => regio.value.split(" ")[1] === regioId.split(" ")[1])
        ?.label.replace("RWS ", "EXT ");
    } else {
      return regioId;
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="user-menu"
          {...lisFade}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-20 grid cursor-pointer place-items-center p-8"
        >
          <div className="relative h-full w-full">
            <motion.div
              ref={userListRef}
              role="dialog"
              aria-label="Gebruikersmenu"
              tabIndex={-1}
              {...lisFadeDown}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-3 max-h-[calc(100%-0.75rem)] w-[min(19rem,100%)] origin-top-right cursor-default overflow-y-auto rounded-panel border border-border bg-white shadow-jubilation outline-none"
            >
              <div className="border-b border-border bg-surface px-4 py-2.5">
                <p className="truncate text-sm font-semibold text-text">
                  {user.user_name}
                </p>
                <p className="mt-0.5 truncate text-xs capitalize text-text-muted">
                  {getRegioName(user.role)}
                </p>
              </div>

              <div className="py-1">
                {user.role === "admin" &&
                  location.pathname !== "/dashboard" && (
                    <MenuLink
                      href="/dashboard"
                      label="dashboard"
                      Icon={FiGrid}
                    />
                  )}

                {location.pathname !== "/installations" && (
                  <MenuLink
                    href="/installations"
                    label="installations"
                    Icon={FiPackage}
                  />
                )}
              </div>

              <DisplayScaleControl />

              <div className="border-t border-border py-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpenLogoutModal(true);

                    logAction({
                      message: "User clicked 'Logout' button",
                      step: "User list",
                    });
                  }}
                  className={classNames(
                    menuItemBaseClass,
                    "text-danger hover:bg-danger/10 focus-visible:bg-danger/10"
                  )}
                >
                  <FiLogOut className="size-4 shrink-0" aria-hidden />
                  <span>Uitloggen</span>
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      <LogoutModal
        key="logout-modal"
        setOpenList={setIsOpen}
        isOpen={openLogoutModal}
        setIsOpen={setOpenLogoutModal}
      />
    </AnimatePresence>
  );
}
