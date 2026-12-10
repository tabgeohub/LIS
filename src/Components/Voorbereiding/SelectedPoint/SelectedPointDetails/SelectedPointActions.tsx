import PanelActionButtons from "Components/Common/PanelActionButtons";

type Action = { label: string; onClick: () => void };

export function SelectedPointActions({ actions }: { actions: Action[] }) {
  return <PanelActionButtons actions={actions} />;
}
