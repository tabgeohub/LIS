import PasswordConfirmFields from "../shared/PasswordConfirmFields";
import { dashboardPanelClass, dashboardPanelTitleClass } from "../dashboardStyles";

export function ResetPasswordForm(props: {
  username?: string;
  formData: { password: string; confirmPassword: string };
  loading: boolean;
  onBack: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className={`${dashboardPanelClass} p-6`}>
      <h2 className={`${dashboardPanelTitleClass} mb-6`}>
        Reset Password for {props.username}
      </h2>
      <form onSubmit={props.onSubmit} className="space-y-6">
        <PasswordConfirmFields
          password={props.formData.password}
          confirmPassword={props.formData.confirmPassword}
          onChange={props.onChange}
          passwordLabel="New Password *"
        />
        <ResetPasswordActions loading={props.loading} onBack={props.onBack} />
      </form>
    </div>
  );
}

function ResetPasswordActions(props: {
  loading: boolean;
  onBack: () => void;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="submit"
        disabled={props.loading}
        className="primary-button px-6"
      >
        {props.loading ? "Resetting..." : "Reset Password"}
      </button>
      <button
        type="button"
        onClick={props.onBack}
        className="secondary-button px-6"
      >
        Cancel
      </button>
    </div>
  );
}
