import { FaMinus, FaPlus } from "react-icons/fa6";
import useLogAction from "hooks/useLogAction";

export function ParentItemToggle({
  title,
  open,
  setOpen,
}: {
  title: string;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const logAction = useLogAction();
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={open ? `${title} inklappen` : `${title} uitklappen`}
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
        logAction({
          message: `User ${open ? "closed" : "opened"} parent item '${title}'`,
          step: "Kaartlegende",
        });
      }}
      className="mr-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-control text-shell-caption focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {open ? <FaMinus /> : <FaPlus />}
    </button>
  );
}
