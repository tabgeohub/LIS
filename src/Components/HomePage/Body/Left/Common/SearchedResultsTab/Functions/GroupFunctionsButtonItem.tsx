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
    <div
      className="flex cursor-pointer gap-x-4 border border-border px-lis-row py-lis-row transition-colors duration-theme hover:bg-primary-muted"
      onClick={() => {
        onClick();

        logAction({
          message: `User clicked ${title} button in ${target} drop down`,
          step: "Searched results",
        });
      }}
    >
      <div className="my-auto text-xl text-primary">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-text">{title}</p>
        <p className="text-sm text-text-muted">{description}</p>
      </div>
    </div>
  );
}
