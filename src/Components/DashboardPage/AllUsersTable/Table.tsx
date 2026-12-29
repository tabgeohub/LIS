import { KeycloakUser } from "hooks/zustand/ui";
import {
  dashboardActionLinkClass,
  dashboardDangerLinkClass,
  dashboardTableCellClass,
  dashboardTableHeadClass,
  dashboardWarningLinkClass,
} from "../dashboardStyles";

type TableProps = {
  users: KeycloakUser[];
  onEditUser: (user: KeycloakUser) => void;
  onResetPassword: (user: KeycloakUser) => void;
  onDeleteUser: (user: KeycloakUser) => void;
};

export default function Table({
  users,
  onEditUser,
  onResetPassword,
  onDeleteUser,
}: TableProps) {
  if (users.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-text-muted">No users found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border">
        <thead>
          <tr>
            <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Username</th>
            <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Email</th>
            <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Roles</th>
            <th className={`px-6 py-3 ${dashboardTableHeadClass}`}>Enabled</th>
            <th className={`px-6 py-3 text-right ${dashboardTableHeadClass}`}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-white">
          {users.map((user) => (
            <tr
              key={user.id}
              className="transition-colors duration-theme hover:bg-primary-muted"
            >
              <td className={`${dashboardTableCellClass} font-medium`} title={user.username || undefined}>
                {user.username || "N/A"}
              </td>
              <td className={`${dashboardTableCellClass} text-text-muted`} title={user.email || undefined}>
                {user.email || "N/A"}
              </td>
              <td className={`${dashboardTableCellClass} text-text-muted`}>
                {user.realmRoles && user.realmRoles.length > 0
                  ? user.realmRoles.join(", ")
                  : "No roles"}
              </td>
              <td className={dashboardTableCellClass}>
                {user.enabled ? (
                  <span className="inline-flex rounded-control bg-primary-muted px-2 text-sm font-semibold leading-5 text-primary">
                    Yes
                  </span>
                ) : (
                  <span className="inline-flex rounded-control bg-danger/10 px-2 text-sm font-semibold leading-5 text-danger">
                    No
                  </span>
                )}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onEditUser(user)}
                    className={dashboardActionLinkClass}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onResetPassword(user)}
                    className={dashboardWarningLinkClass}
                  >
                    Reset Password
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteUser(user)}
                    className={dashboardDangerLinkClass}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
