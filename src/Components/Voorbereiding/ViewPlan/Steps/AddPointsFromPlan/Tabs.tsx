import { useContent } from "hooks/useContent";
import { viewPlanTabClass } from "../../viewPlanChrome";

export default function Tabs({
  selectedTab,
  setSelectedTab,
}: {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}) {
  const content = useContent();
  return (
    <div className="absolute top-8 z-10 flex w-full justify-center border-y border-shell-border bg-white py-2">
      <div className="inline-flex gap-1 rounded-control bg-shell-control-hover p-1">
        <button
          type="button"
          aria-pressed={selectedTab === "flightplan"}
          className={`${viewPlanTabClass} ${
            selectedTab === "flightplan"
              ? "bg-white text-primary"
              : "text-shell-label hover:bg-shell-hover"
          }`}
          onClick={() => setSelectedTab("flightplan")}
        >
          {content.voorbereiding.addPointsFromPlan.tabs.flightplans}
        </button>
        <button
          type="button"
          aria-pressed={selectedTab === "template"}
          className={`${viewPlanTabClass} ${
            selectedTab === "template"
              ? "bg-white text-primary"
              : "text-shell-label hover:bg-shell-hover"
          }`}
          onClick={() => setSelectedTab("template")}
        >
          {content.voorbereiding.addPointsFromPlan.tabs.templates}
        </button>
      </div>
    </div>
  );
}
