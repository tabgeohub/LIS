import { useContent } from "hooks/useContent";
import LoadingBars from "Components/Common/LoadingBars";

export default function Step2() {
  const content = useContent();

  return (
    <div role="status" className="flex flex-col items-center gap-3 rounded-lg border border-border bg-white p-4 text-center">
      <LoadingBars />
      <p className="text-sm text-shell-label">
        {content.tools.exporteer.modal.loading}
      </p>
    </div>
  );
}
