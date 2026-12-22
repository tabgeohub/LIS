import {
  PLAN_VIEW_TABS,
  plansTabClass,
  plansTabListClass,
} from "../bottomPanelClasses";

export default function TabsComp({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tabValue: string) => void;
}) {
  return (
    <div
      role="tablist"
      className={plansTabListClass}
    >
      {PLAN_VIEW_TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.value}
          onClick={() => onTabChange(tab.value)}
          className={plansTabClass(activeTab === tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
