import useLogAction from "hooks/useLogAction";

export default function GroupFunctionsButtonItem({
  icon,
  title,
  description,
  onClick,
  target,
}: {
  icon: JSX.Element;
  title: string;
  description: string;
  onClick: () => void;
  target: string;
}) {
  const logAction = useLogAction();

  return (
    <button type="button"
      className="flex min-h-11 w-full items-center gap-3 rounded-control px-3 py-2 text-left transition-colors duration-theme hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
      onClick={() => {
        onClick();

        logAction({
          message: `User clicked ${title} button in ${target} drop down`,
          step: "Searched results",
        });
      }}
    >
      <div className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-xl text-primary" aria-hidden>{icon}</div>
      <div className="min-w-0">
        <p className="break-words text-sm font-semibold text-text">{title}</p>
        <p className="sr-only">{description}</p>
      </div>
    </button>
  );
}
