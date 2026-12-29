import { useState } from "react";
import { useUsersManagementState } from "hooks/zustand/ui";
import RoleSelect from "../shared/RoleSelect";
import { useKeycloakRoles } from "../shared/useKeycloakRoles";
import PasswordConfirmFields from "../shared/PasswordConfirmFields";
import {
  emptyAddUserForm,
  submitCreateUser,
  type AddUserFormData,
} from "./submitCreateUser";
import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

export default function AddUser() {
  const handleCreateSuccess = useUsersManagementState(
    (state) => state.handleCreateSuccess
  );
  const [formData, setFormData] = useState<AddUserFormData>(emptyAddUserForm);
  const { loadingRoles, filteredRealmRoles } = useKeycloakRoles();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const ok = await submitCreateUser({
      formData,
      onSuccess: handleCreateSuccess,
    });
    if (ok) setFormData(emptyAddUserForm);
    setLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h2 className={dashboardPanelTitleClass}>Add User</h2>
      </div>
      <form onSubmit={handleSubmit} className={`${dashboardPanelBodyClass} space-y-6`}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="username" className="labelClass mb-1">
              Username *
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              required
              className="inputClass"
              placeholder="Username"
            />
          </div>

          <div>
            <label htmlFor="email" className="labelClass mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="inputClass"
              placeholder="Email"
            />
          </div>
        </div>

        <PasswordConfirmFields
          password={formData.password}
          confirmPassword={formData.confirmPassword}
          onChange={handleInputChange}
        />

        <div>
          <label htmlFor="role" className="labelClass mb-1">
            Role
          </label>
          <RoleSelect
            id="role"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            roles={filteredRealmRoles}
            loading={loadingRoles}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading || loadingRoles}
            className="primary-button px-6"
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
}
