import { dashboardPanelClass } from "../dashboardStyles";

export default function NoUserSelectedPanel() {
  return (
    <div className={`${dashboardPanelClass} p-6`}>
      <p className="text-sm text-text-muted">No user selected</p>
    </div>
  );
}
