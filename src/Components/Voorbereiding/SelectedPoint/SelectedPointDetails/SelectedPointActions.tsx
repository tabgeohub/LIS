import PanelActionButtons, {
  type PanelAction,
} from "Components/Common/PanelActionButtons";

export function SelectedPointActions({ actions }: { actions: PanelAction[] }) {
  return (
    <PanelActionButtons
      actions={actions}
      appearance="light"
      layout="stack"
      className="mt-3 flex flex-col gap-1.5"
    />
  );
}
