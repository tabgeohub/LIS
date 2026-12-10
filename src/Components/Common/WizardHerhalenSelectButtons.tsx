import { useContent } from "hooks/useContent";

type WizardHerhalenSelectButtonsProps = {
  onSelectAll: () => void;
  onSelectNone: () => void;
};

export default function WizardHerhalenSelectButtons({
  onSelectAll,
  onSelectNone,
}: WizardHerhalenSelectButtonsProps) {
  const content = useContent();

  return (
    <div className="mt-2 flex items-center gap-x-2 text-[13px] font-medium text-primary">
      <button
        type="button"
        onClick={onSelectAll}
        className="transition-colors duration-theme hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {content.common.selecteerAlle}
      </button>
      <div className="h-4 w-px bg-primary/30" />
      <button
        type="button"
        onClick={onSelectNone}
        className="transition-colors duration-theme hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {content.common.selecteerGeen}
      </button>
    </div>
  );
}
