import type { EditFormController, EditFormProps } from "./editFormTypes";
import { renderEditFormScreen } from "./renderEditFormScreen";

export function EditFormView(
  props: EditFormProps & { ctrl: EditFormController }
) {
  return (
    <div className="flex h-full min-h-0 flex-col">{renderEditFormScreen(props)}</div>
  );
}
