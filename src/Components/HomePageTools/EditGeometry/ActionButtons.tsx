import PanelActionButtons from "Components/Common/PanelActionButtons";
import type { EditGeometryActionProps } from "./editGeometryActionProps";

export default function ActionButtons({
  geometry,
  onEditClick,
  onDeleteClick,
}: EditGeometryActionProps) {
  return (
    <PanelActionButtons
      actions={[
        {
          label: "Bewerken",
          onClick: (event) => {
            event?.stopPropagation();
            onEditClick(geometry);
          },
        },
        {
          label: "Verwijderen",
          variant: "danger",
          onClick: (event) => {
            event?.stopPropagation();
            onDeleteClick(geometry);
          },
        },
      ]}
    />
  );
}
