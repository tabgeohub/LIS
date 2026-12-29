export function planAttachmentAlt({
  pointName,
  index,
}: {
  pointName?: string | null;
  index: number;
}) {
  const name = pointName?.trim();
  if (name) return `Foto ${index + 1} van ${name}`;
  return `Foto ${index + 1}`;
}
