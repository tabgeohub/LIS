import { useContent } from "hooks/useContent";
import { FiImage } from "react-icons/fi";

export default function FotoEmptyState() {
  const content = useContent();

  return (
    <div className="p-3">
      <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-white px-4 py-8 text-center">
        <span className="grid size-11 place-items-center rounded-lg bg-blue-50 text-primary">
          <FiImage className="size-5" aria-hidden />
        </span>
        <p className="text-sm text-shell-label">
          {content.nabewerking.vluchtenZoeken.step2.waarnemingen.editPointDetails.noImages}
        </p>
      </div>
    </div>
  );
}
