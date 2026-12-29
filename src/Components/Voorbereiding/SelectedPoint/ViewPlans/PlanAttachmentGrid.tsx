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
      <label className="text-sm font-medium text-shell-label">Foto's</label>
      <div className="grid grid-cols-2 gap-2">
        {attachments.map((attachment, index) => (
          <img
            key={attachment.id}
            src={attachmentDisplayUrl(attachment.url)}
            alt={planAttachmentAlt({ pointName, index })}
            className="aspect-square cursor-pointer rounded-card border border-shell-border object-cover transition-colors hover:border-primary"
            onClick={() => onImageClick(index)}
          />
        ))}
      </div>
    </div>
  );
}
