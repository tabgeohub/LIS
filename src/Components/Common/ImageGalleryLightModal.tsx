import { Dialog, DialogPanel } from "@headlessui/react";

export function ImageGalleryLightModal({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      aria-label="Fotoweergave"
      className="relative z-[100000] focus:outline-none"
    >
      <DialogPanel className="fixed inset-0 flex flex-col overflow-hidden bg-white">
        {children}
      </DialogPanel>
    </Dialog>
  );
}
