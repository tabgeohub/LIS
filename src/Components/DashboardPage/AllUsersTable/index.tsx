import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { KeycloakUser } from "hooks/zustand/ui";
import Table from "./Table";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { useUsersManagementState } from "hooks/zustand/ui";
import { filterUnwantedRoleNames } from "../shared/keycloakRoleTypes";
import { deleteKeycloakUser, removeDeletedUserFromList } from "./deleteUserHelpers";
import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

function filterUnwantedRoles(roles: string[]): string[] {
  return filterUnwantedRoleNames(roles);
}

function mapKeycloakUserToUser(keycloakUser: KeycloakUser): KeycloakUser {
  const realmRoles = keycloakUser.realmRoles || [];
  const clientRoles = keycloakUser.clientRoles || {};
  const allClientRoles = Object.values(clientRoles).flat();

  const allRoles = Array.from(new Set([...realmRoles, ...allClientRoles]));
  const filteredRoles = filterUnwantedRoles(allRoles);

  return {
    ...keycloakUser,
    realmRoles: filteredRoles,
  };
}

export default function AllUsersTable() {
  const refreshTrigger = useUsersManagementState(
    (state) => state.refreshTrigger
  );
  const handleEditUser = useUsersManagementState(
    (state) => state.handleEditUser
  );
  const handleResetPassword = useUsersManagementState(
    (state) => state.handleResetPassword
  );
  const [users, setUsers] = useState<KeycloakUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<KeycloakUser | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${getBackEndUrl()}/api/keycloak/management/users`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || `Failed to fetch users (${response.status})`
        );
      }

      const keycloakUsers = data as KeycloakUser[];
      const mappedUsers = keycloakUsers.map(mapKeycloakUserToUser);

      setUsers(mappedUsers);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [refreshTrigger]);

  const handleDeleteClick = (user: KeycloakUser) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;

    setDeleting(true);
    try {
      await deleteKeycloakUser(userToDelete.id);
      toast.success("User deleted successfully");
      setUsers((prev) => removeDeletedUserFromList(prev, userToDelete.id));
      setDeleteModalOpen(false);
      setUserToDelete(null);
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete user");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h1 className={dashboardPanelTitleClass}>All Users</h1>
      </div>

      <div className={dashboardPanelBodyClass}>
        {loading ? (
          <div className="py-8 text-center">
            <p className="text-sm text-text-muted">Loading users...</p>
          </div>
        ) : (
          <Table
            users={users}
            onEditUser={handleEditUser}
            onResetPassword={handleResetPassword}
            onDeleteUser={handleDeleteClick}
          />
        )}
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setUserToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        userName={userToDelete?.username || userToDelete?.email || "Unknown"}
        loading={deleting}
      />
    </div>
  );
}

