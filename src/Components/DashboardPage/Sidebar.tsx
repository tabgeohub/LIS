import { useLocation, useNavigate } from "react-router-dom";
import { useUsersManagementState } from "hooks/zustand/ui";
import { dashboardNavItemClass } from "./dashboardStyles";

const SIDEBAR_TABS = [
  { key: "all" as const, label: "All Users" },
  { key: "create" as const, label: "Add User" },
  { key: "roles" as const, label: "All Roles" },
  { key: "migrations" as const, label: "Finished flight plans" },
];

export default function Sidebar() {
  const activeTab = useUsersManagementState((state) => state.activeTab);
  const setActiveTab = useUsersManagementState((state) => state.setActiveTab);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="min-h-screen w-64 border-r border-border bg-white">
      <div className="p-4">
        <h2 className="mb-4 text-sm font-semibold tracking-wide text-text-muted">
          User Management
        </h2>
        <nav className="space-y-1.5" aria-label="User management sections">
          {SIDEBAR_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  if (location.pathname !== "/dashboard") navigate("/dashboard");
                }}
                aria-current={isActive ? "page" : undefined}
                className={dashboardNavItemClass(isActive)}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
