import { FaExternalLinkAlt } from "react-icons/fa";
import { LuSquareChevronDown } from "react-icons/lu";

export default function SelectedPlanRowActions({
  detailHref,
  onDropdownClick,
  accordionOpen = false,
  externalLinkTitle = "Open details in nieuw tabblad",
  dropdownTitle = "Toon of verberg afbeeldingen",
}: {
  detailHref: string;
  onDropdownClick?: () => void;
  accordionOpen?: boolean;
  externalLinkTitle?: string;
  dropdownTitle?: string;
}) {
  return (
    <div className="ml-auto flex shrink-0 items-center gap-1 self-start">
      <a
        href={detailHref}
        target="_blank"
        rel="noopener noreferrer"
        title={externalLinkTitle}
        aria-label={externalLinkTitle}
        onClick={(e) => e.stopPropagation()}
        className="grid size-10 place-items-center rounded-control text-primary transition-colors hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <FaExternalLinkAlt className="size-4" />
      </a>
      <button
        type="button"
        title={dropdownTitle}
        aria-label={dropdownTitle}
        aria-expanded={accordionOpen}
        onClick={(e) => {
          e.stopPropagation();
          onDropdownClick?.();
        }}
        className="grid size-10 place-items-center rounded-control text-primary transition-colors hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <LuSquareChevronDown
          className={`size-[1.125rem] transition-transform duration-200 ease-out ${
            accordionOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
