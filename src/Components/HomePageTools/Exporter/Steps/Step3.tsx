import { useContent } from "hooks/useContent";
import { FiCheckCircle, FiDownload } from "react-icons/fi";

export default function Step3({ downloadMap }: { downloadMap: () => void }) {
  const content = useContent();

  return (
    <div className="space-y-4 rounded-lg border border-border bg-white p-3">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary">
          <FiCheckCircle className="size-5" aria-hidden />
        </span>
        <p role="status" className="text-sm text-shell-label">
          {content.tools.exporteer.modal.step3Text}
        </p>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={() => downloadMap()} className="primary-button gap-2">
          <FiDownload className="size-5" aria-hidden />
          {content.tools.exporteer.modal.step3Btn}
        </button>
      </div>
    </div>
  );
}
