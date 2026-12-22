import PanelActionButtons, {
  type PanelAction,
} from "Components/Common/PanelActionButtons";

export function SelectedPointActions({ actions }: { actions: PanelAction[] }) {
  return (
    <PanelActionButtons
      actions={actions}
      appearance="light"
      layout="stack"
      className="flex flex-col gap-2"
    />
  );
}
