export function SelectedPointDetailsList({
  details,
}: {
  details: Array<{ label: string; value: unknown }>;
}) {
  return (
    <dl className="mt-2 divide-y divide-shell-border">
      {details.map((detail) => (
        <div key={detail.label} className="grid gap-1 py-2 sm:grid-cols-2 sm:gap-3">
          <dt className="text-sm font-medium text-shell-label">{detail.label}</dt>
          <dd className="min-w-0 break-words text-sm text-shell-text">{String(detail.value ?? "")}</dd>
        </div>
      ))}
    </dl>
  );
}
