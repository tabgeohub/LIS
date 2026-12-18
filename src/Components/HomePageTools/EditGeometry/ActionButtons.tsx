import PanelActionButtons from "Components/Common/PanelActionButtons";
import { LIS_ACTION_ICONS } from "Components/HomePage/Head/Common/lisIconRegistry";
import type { EditGeometryActionProps } from "./editGeometryActionProps";

export default function ActionButtons({
  geometry,
  onEditClick,
  onDeleteClick,
}: EditGeometryActionProps) {
  return (
    <PanelActionButtons
      appearance="link"
      className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 pl-7"
      actions={[
        {
          label: "Bewerken",
          variant: "secondary",
          iconPath: LIS_ACTION_ICONS.editGeometry,
          onClick: (event) => {
            event?.stopPropagation();
            onEditClick(geometry);
          },
        },
        {
          label: "Verwijderen",
          variant: "danger",
          iconPath: LIS_ACTION_ICONS.deleteGeometry,
          onClick: (event) => {
            event?.stopPropagation();
            onDeleteClick(geometry);
          },
        },
      ]}
    />
  );
}
