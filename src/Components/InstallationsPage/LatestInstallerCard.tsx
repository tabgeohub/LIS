import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { formatBytes } from "helpers/format/formatBytes";
import type { InstallerMeta } from "Types/installer";

type LatestInstallerCardProps = {
  loading: boolean;
  installer: InstallerMeta | null;
};

export default function LatestInstallerCard({
  loading,
  installer,
}: LatestInstallerCardProps) {
  return (
    <section className="rounded-panel border border-border bg-white p-6">
      <h2 className="text-lg font-medium text-text">Latest installer</h2>

      {loading ? (
        <p className="mt-3 text-sm text-text-muted">Loading installer info...</p>
      ) : !installer ? (
        <p className="mt-3 text-sm text-text-muted">No installer uploaded yet.</p>
      ) : (
        <div className="mt-4 space-y-2 text-sm text-text">
          <p>
            <span className="font-medium">File:</span> {installer.originalName}
          </p>
          <p>
            <span className="font-medium">Version:</span>{" "}
            {installer.version || "Not set"}
          </p>
          <p>
            <span className="font-medium">Size:</span>{" "}
            {formatBytes(installer.size)}
          </p>
          <p>
            <span className="font-medium">Uploaded:</span>{" "}
            <span className="tabular-nums">
              {new Date(installer.uploadedAt).toLocaleString()}
            </span>
          </p>

          <a
            href={`${getBackEndUrl()}/api/installers/download`}
            className="primary-button mt-4"
          >
            Download installer
          </a>
        </div>
      )}
    </section>
  );
}
