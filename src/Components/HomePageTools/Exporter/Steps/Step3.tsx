import { useContent } from "hooks/useContent";

export default function Step3({ downloadMap }: { downloadMap: () => void }) {
  const content = useContent();

  return (
    <div className="px-2 pb-2 pt-4">
      <p className="text-sm text-text">
        {content.tools.exporteer.modal.step3Text}
      </p>

      <div className="mt-4 flex justify-end">
        <button type="button" onClick={() => downloadMap()} className="primary-button">
          {content.tools.exporteer.modal.step3Btn}
        </button>
      </div>
    </div>
  );
}
