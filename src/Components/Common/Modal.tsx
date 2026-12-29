import { Dialog, DialogPanel } from "@headlessui/react";
import { classNames } from "helpers/dom/classNames";
import { modalOverlayClass, modalPanelBaseClass } from "./modalStyles";

export default function Modal({
  isOpen,
  setIsOpen,
  children,
  unclosed = false,
  className,
  layerClassName = "z-10",
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  children: React.ReactNode;
  unclosed?: boolean;
  /** Size / layout extras. Radius, border, and shadow come from the shared panel base. */
  className?: string;
  /** Stacking layer. Raise it only for a dialog opened from a full-screen overlay. */
  layerClassName?: string;
}) {
  function close() {
    if (unclosed) return;

    setIsOpen(false);
  }

  return (
    <Dialog
      open={isOpen}
      as="div"
      className={classNames("relative focus:outline-none", layerClassName)}
      onClose={close}
    >
      <div className={modalOverlayClass}>
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className={classNames(
              modalPanelBaseClass,
              className ?? "w-full max-h-[90vh] max-w-md p-6"
            )}
          >
            {children}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
