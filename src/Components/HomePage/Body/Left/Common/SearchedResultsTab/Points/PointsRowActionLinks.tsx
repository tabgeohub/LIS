import PanelActionButtons from "Components/Common/PanelActionButtons";
import { pointActionIcons } from "Components/Common/pointActionIcons";
import { useContent } from "hooks/useContent";

export function PointsRowActionLinks(props: {
  onEdit: () => void;
  onDelete: () => void;
  onViewPlans: () => void;
  onAddToPlan: () => void;
}) {
  const tabs = useContent().bottomSection.editPointTabs;
  return (
    <PanelActionButtons
      appearance="light"
      actions={[
        {
          label: tabs.editPoint,
          onClick: props.onEdit,
          variant: "secondary",
          iconPath: pointActionIcons.edit,
        },
        {
          label: tabs.deletePoint,
          onClick: props.onDelete,
          variant: "danger",
          iconPath: pointActionIcons.delete,
        },
        {
          label: tabs.viewObservations,
          onClick: props.onViewPlans,
          variant: "secondary",
          iconPath: pointActionIcons.observations,
        },
        {
          label: tabs.addToPlan,
          onClick: props.onAddToPlan,
          variant: "primary",
          iconPath: pointActionIcons.addToPlan,
        },
      ]}
    />
  );
}
