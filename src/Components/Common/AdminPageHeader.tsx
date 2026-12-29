type AdminPageHeaderProps = {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
};

/** Shared header for admin utility pages (installers, device updates). */
export default function AdminPageHeader({
  title,
  description,
  backHref = "/",
  backLabel = "Back to LIS",
}: AdminPageHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-text">{title}</h1>
        <p className="mt-1 text-sm text-text-muted">{description}</p>
      </div>
      <a
        href={backHref}
        className="inline-flex min-h-[36px] shrink-0 items-center rounded-control border border-border bg-white px-4 py-2 text-sm text-text hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {backLabel}
      </a>
    </div>
  );
}
