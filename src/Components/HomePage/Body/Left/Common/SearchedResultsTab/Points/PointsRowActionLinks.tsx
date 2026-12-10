import PanelActionButtons from "Components/Common/PanelActionButtons";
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
      actions={[
        { label: tabs.editPoint, onClick: props.onEdit },
        { label: tabs.deletePoint, onClick: props.onDelete, variant: "danger" },
        { label: tabs.viewObservations, onClick: props.onViewPlans },
        { label: tabs.addToPlan, onClick: props.onAddToPlan },
      ]}
    />
  );
}
