import useLogAction from "hooks/useLogAction";
import { useWorkspacePanels } from "./WorkspacePanelContext";

export default function ChevronButton({
  setOpenSideBar,
  openSideBar,
}: {
  setOpenSideBar: (value: boolean) => void;
  openSideBar: boolean;
}) {
  const logAction = useLogAction();
  const { needsSwitch } = useWorkspacePanels();
  const label = needsSwitch && openSideBar
    ? "Zijpaneel inklappen om ruimte voor de kaart te maken"
    : openSideBar ? "Zijpaneel inklappen" : "Zijpaneel uitklappen";

  return (
    <button
      type="button"
      aria-expanded={openSideBar}
      aria-label={label}
      title={label}
      className="lis-chrome-icon-btn lis-panel-toggle absolute left-2 top-2 z-10"
      onClick={() => {
        setOpenSideBar(!openSideBar);
        logAction({
          message: `User clicked on 'ChevronButton' to set openSideBar to ${
            openSideBar ? "closed" : "open"
          }`,
        });
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`h-4 w-4 transition-transform duration-150 motion-reduce:transition-none ${openSideBar ? "rotate-180" : ""}`}
      >
        <path
          d="M9 6l6 6-6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
