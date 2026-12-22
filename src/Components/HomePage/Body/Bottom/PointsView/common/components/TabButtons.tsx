import { classNames } from "helpers/dom/classNames";
import { pointsTabCountClass, pointsTabListClass } from "../../../bottomPanelClasses";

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
      className={pointsTabListClass}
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
                pointsTabCountClass,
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
