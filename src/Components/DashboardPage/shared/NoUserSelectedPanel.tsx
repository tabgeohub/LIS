import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

export default function NoUserSelectedPanel() {
  return (
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h2 className={dashboardPanelTitleClass}>No user selected</h2>
      </div>
      <div className={dashboardPanelBodyClass}>
        <p className="text-sm text-text-muted">Select a user from All Users to continue.</p>
      </div>
    </div>
  );
}
