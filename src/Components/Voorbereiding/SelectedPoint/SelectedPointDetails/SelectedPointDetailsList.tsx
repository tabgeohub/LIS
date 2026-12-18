export function SelectedPointDetailsList({
  details,
}: {
  details: Array<{ label: string; value: unknown }>;
}) {
  if (!details.at(0)?.value) return <div className="h-[50vh]" />;
  return (
    <div className="h-[50vh] overflow-y-scroll thin-scrollbar">
      {details.map((detail) => (
        <div key={detail.label} className="mt-3 -space-y-1">
          <p className="text-xs font-medium text-text-muted">{detail.label}</p>
          <p className="text-base text-text">{String(detail.value ?? "")}</p>
        </div>
      ))}
    </div>
  );
}
