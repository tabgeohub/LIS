import { IoIosArrowBack } from "react-icons/io";
import { dashboardActionLinkClass } from "../dashboardStyles";

export function EditUserFormActions(props: {
  loading: boolean;
  loadingRoles: boolean;
  onBack: () => void;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="submit"
        disabled={props.loading || props.loadingRoles}
        className="primary-button px-6"
      >
        {props.loading ? "Updating..." : "Update User"}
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

export function EditUserFormHeader(props: { onBack: () => void }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <button
        type="button"
        onClick={props.onBack}
        className={`flex items-center gap-2 ${dashboardActionLinkClass}`}
      >
        <IoIosArrowBack className="h-5 w-5" />
        <span className="font-medium">All Users</span>
      </button>
    </div>
  );
}
