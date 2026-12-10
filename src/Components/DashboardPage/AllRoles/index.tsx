import { useKeycloakRoles } from "../shared/useKeycloakRoles";
import {
  filterRealmRoles,
  splitExternalInternalRoles,
} from "../shared/keycloakRoleTypes";
import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

export default function AllRoles() {
  const { availableRoles, loadingRoles, filteredRealmRoles } = useKeycloakRoles();
  const { externalRoles, internalRoles } =
    splitExternalInternalRoles(filteredRealmRoles);

  return (
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h1 className={dashboardPanelTitleClass}>All Roles</h1>
      </div>

      {loadingRoles ? (
        <div className={`${dashboardPanelBodyClass} text-sm text-text-muted`}>
          Loading roles...
        </div>
      ) : (
        <div className={`${dashboardPanelBodyClass} space-y-8`}>
          <section>
            <h2 className="mb-4 text-sm font-semibold text-text">
              Internal Roles ({internalRoles.length})
            </h2>
            <ul className="space-y-2">
              {internalRoles.map((role) => (
                <li
                  key={role.id}
                  className="rounded-control border border-border bg-surface px-4 py-2 text-sm text-text"
                >
                  {role.name}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-sm font-semibold text-text">
              External Roles ({externalRoles.length})
            </h2>
            <ul className="space-y-2">
              {externalRoles.map((role) => (
                <li
                  key={role.id}
                  className="rounded-control border border-border bg-surface px-4 py-2 text-sm text-text"
                >
                  {role.name}
                </li>
              ))}
            </ul>
          </section>

          {filteredRealmRoles.length === 0 && (
            <p className="text-sm text-text-muted">
              No assignable roles found ({availableRoles.realmRoles.length}{" "}
              total, {filterRealmRoles(availableRoles.realmRoles).length}{" "}
              filtered).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
