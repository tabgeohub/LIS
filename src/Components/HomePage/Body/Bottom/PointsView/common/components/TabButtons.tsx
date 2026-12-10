import { classNames } from "helpers/dom/classNames";

interface TabButtonsProps {
  tab: string;
  setTab: (tab: string) => void;
  pointsTableLength: number;
  geometriesTableLength: number;
  flightPlansLength: number;
}

type TabId = "points" | "geometries" | "flightPlans";

export default function TabButtons({
  tab,
  setTab,
  pointsTableLength,
  geometriesTableLength,
  flightPlansLength,
}: TabButtonsProps) {
  const tabs = (
    [
      { id: "points" as const, label: "Aandachtspunten", count: pointsTableLength },
      { id: "geometries" as const, label: "Geometrieën", count: geometriesTableLength },
      { id: "flightPlans" as const, label: "Vluchtplan", count: flightPlansLength },
    ] satisfies { id: TabId; label: string; count: number }[]
  ).filter((t) => t.count > 0);

  return (
    <div
      role="tablist"
      aria-label="Tabelweergave"
      className="flex min-w-0 max-w-full shrink-0 gap-1 overflow-hidden border-b border-border bg-surface-sunken px-3 pb-0 pt-2"
    >
      {tabs.map(({ id, label, count }) => {
        const isActive = tab === id;

        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setTab(id)}
            className={classNames(
              "relative flex items-center gap-2 rounded-t-control border px-4 py-2 text-sm transition-colors duration-theme",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1",
              isActive
                ? "z-10 -mb-px border-border border-b-white bg-white font-semibold text-primary shadow-sm"
                : "border-transparent bg-transparent font-medium text-text-muted hover:bg-primary-muted hover:text-primary"
            )}
          >
            <span>{label}</span>
            <span
              className={classNames(
                "inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs tabular-nums",
                isActive
                  ? "bg-primary/10 font-semibold text-primary"
                  : "bg-surface text-text-muted"
              )}
            >
              {count}
            </span>
            {isActive && (
              <span
                className="absolute inset-x-0 -bottom-px h-0.5 bg-primary rounded-full"
                aria-hidden
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
