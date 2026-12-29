type AdminUploadFormProps = {
  version: string;
  setVersion: (value: string) => void;
  setFile: (file: File | null) => void;
  uploading: boolean;
  deleting: boolean;
  canDelete: boolean;
  onUpload: (e: React.FormEvent<HTMLFormElement>) => void;
  onDeleteLatest: () => void;
};

export default function AdminUploadForm({
  version,
  setVersion,
  setFile,
  uploading,
  deleting,
  canDelete,
  onUpload,
  onDeleteLatest,
}: AdminUploadFormProps) {
  return (
    <section className="mt-6 rounded-panel border border-border bg-white p-6">
      <h2 className="text-lg font-medium text-text">Admin upload</h2>
      <p className="mt-1 text-sm text-text-muted">
        Allowed files: .exe, .msi, .zip (max 1 GB). Upload replaces the existing
        installer.
      </p>

      <form className="mt-4 space-y-4" onSubmit={onUpload}>
        <div className="space-y-1">
          <label htmlFor="installer-version" className="labelClass">
            Version (optional)
          </label>
          <input
            id="installer-version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            type="text"
            className="inputClass"
            placeholder="e.g. 1.0.2"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="installer-file" className="labelClass">
            Installer file
          </label>
          <input
            id="installer-file"
            type="file"
            accept=".exe,.msi,.zip"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="inputClass"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={uploading} className="primary-button">
            {uploading ? "Uploading..." : "Upload new installer"}
          </button>

          <button
            type="button"
            disabled={deleting || !canDelete}
            onClick={onDeleteLatest}
            className="danger-button"
          >
            {deleting ? "Deleting..." : "Delete current installer"}
          </button>
        </div>
      </form>
    </section>
  );
}
