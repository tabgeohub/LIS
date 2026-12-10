import type { AvailableRole } from "../shared/keycloakRoleTypes";
import type { EditUserFormData } from "./submitEditUser";
import { EditUserFormFields } from "./EditUserFormFields";
import {
  EditUserFormActions,
  EditUserFormHeader,
} from "./EditUserFormChrome";
import { dashboardPanelClass, dashboardPanelTitleClass } from "../dashboardStyles";

type Props = {
  formData: EditUserFormData;
  loading: boolean;
  loadingRoles: boolean;
  roles: AvailableRole[];
  onBack: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function EditUserForm(props: Props) {
  return (
    <div className={`${dashboardPanelClass} p-6`}>
      <EditUserFormHeader onBack={props.onBack} />
      <h2 className={`${dashboardPanelTitleClass} mb-6`}>Edit User</h2>
      <form onSubmit={props.onSubmit} className="space-y-6">
        <EditUserFormFields {...props} />
        <EditUserFormActions {...props} />
      </form>
    </div>
  );
}
