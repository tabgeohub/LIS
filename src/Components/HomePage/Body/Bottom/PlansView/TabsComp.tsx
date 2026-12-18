import { classNames } from "helpers/dom/classNames";

export default function TabsComp({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tabValue: string) => void;
}) {
  const tabsList = [
    { label: "Details", value: "Details" },
    { label: "Gps_tracks (related)", value: "Gps_tracks" },
    { label: "Gps_locaties (related)", value: "Gps_locaties" },
    { label: "Waypoints (related)", value: "Waypoints" },
    { label: "Tracks (related)", value: "Tracks" },
  ];

  return (
    <div className="bg-surface">
      <div className="flex gap-x-0.5">
        {tabsList.map((tab) => (
          <div
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            className={classNames(
              "flex cursor-pointer justify-between rounded-t-lg border border-border px-2 py-1 text-xs",
              activeTab === tab.value
                ? "bg-white text-text"
                : "bg-surface text-text-muted hover:bg-primary-muted"
            )}
          >
            <p>{tab.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
