import type { AvailableRole } from "../shared/keycloakRoleTypes";
import type { EditUserFormData } from "./submitEditUser";
import { EditUserFormFields } from "./EditUserFormFields";
import {
  EditUserFormActions,
  EditUserFormHeader,
} from "./EditUserFormChrome";
import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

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
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h2 className={dashboardPanelTitleClass}>Edit User</h2>
      </div>
      <div className={dashboardPanelBodyClass}>
        <EditUserFormHeader onBack={props.onBack} />
        <form onSubmit={props.onSubmit} className="space-y-6">
          <EditUserFormFields {...props} />
          <EditUserFormActions {...props} />
        </form>
      </div>
    </div>
  );
}
