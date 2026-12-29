import PasswordConfirmFields from "../shared/PasswordConfirmFields";
import {
  dashboardPanelBodyClass,
  dashboardPanelClass,
  dashboardPanelHeaderClass,
  dashboardPanelTitleClass,
} from "../dashboardStyles";

export function ResetPasswordForm(props: {
  username?: string;
  formData: { password: string; confirmPassword: string };
  loading: boolean;
  onBack: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className={dashboardPanelClass}>
      <div className={dashboardPanelHeaderClass}>
        <h2 className={dashboardPanelTitleClass}>
          Reset Password for {props.username}
        </h2>
      </div>
      <form onSubmit={props.onSubmit} className={`${dashboardPanelBodyClass} space-y-6`}>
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
