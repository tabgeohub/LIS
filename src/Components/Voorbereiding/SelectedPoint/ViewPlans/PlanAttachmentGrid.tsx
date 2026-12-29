import { attachmentDisplayUrl } from "@helpers/arcgis/attachmentDisplayUrl";
import type { AttachmentType } from "Types/finished_plans";
import { planAttachmentAlt } from "./planAttachmentAlt";

export default function PlanAttachmentGrid({
  attachments,
  onImageClick,
  pointName,
}: {
  attachments: AttachmentType[];
  onImageClick: (index: number) => void;
  pointName?: string | null;
}) {
  return (
    <div className="space-y-2 mt-4">
      <p className="text-sm font-medium text-shell-label">Foto's</p>
      <div className="grid grid-cols-2 gap-2">
        {attachments.map((attachment, index) => (
          <button
            key={attachment.id}
            type="button"
            aria-label={`${planAttachmentAlt({ pointName, index })} openen`}
            onClick={() => onImageClick(index)}
            className="block overflow-hidden rounded-card border border-shell-border transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <img
              src={attachmentDisplayUrl(attachment.url)}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
