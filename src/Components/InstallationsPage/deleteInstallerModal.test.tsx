import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { InstallerMeta } from "Types/installer";
import AdminUploadForm from "./AdminUploadForm";
import DeleteInstallerModal from "./DeleteInstallerModal";

// The dialog uses a portal, which the node test environment cannot render.
vi.mock("Components/Common/Modal", () => ({
  default: ({ isOpen, children }: { isOpen: boolean; children: ReactNode }) =>
    isOpen ? <div>{children}</div> : null,
}));

const installer = {
  originalName: "LIS-Setup.exe",
  version: "1.4.2",
} as InstallerMeta;

const renderModal = (props: Partial<Parameters<typeof DeleteInstallerModal>[0]> = {}) =>
  renderToStaticMarkup(
    <DeleteInstallerModal
      isOpen
      installer={installer}
      deleting={false}
      onClose={() => {}}
      onConfirm={() => {}}
      {...props}
    />
  );

const deleteButton = (props: { canDelete: boolean; deleting?: boolean }) =>
  renderToStaticMarkup(
    <AdminUploadForm
      version=""
      setVersion={() => {}}
      setFile={() => {}}
      uploading={false}
      deleting={props.deleting ?? false}
      canDelete={props.canDelete}
      onUpload={() => {}}
      onDeleteLatest={() => {}}
    />
  ).match(/<button[^>]*danger-button[^>]*>/)?.[0];

describe("Installer deletion confirmation", () => {
  it("names the file and version that will be deleted", () => {
    const html = renderModal();

    expect(html).toContain("LIS-Setup.exe");
    expect(html).toContain("1.4.2");
    expect(html).toContain("cannot be undone");
  });

  it("leaves the version out when none is set", () => {
    expect(renderModal({ installer: { ...installer, version: "" } })).not.toContain("version");
  });

  it("blocks both dialog actions while deletion is pending", () => {
    const html = renderModal({ deleting: true });

    expect(html).toContain("Deleting...");
    expect(html.match(/<button[^>]*(danger|secondary)-button[^>]*>/g)).toHaveLength(2);
    expect(html.match(/<button[^>]*disabled=""[^>]*>/g)).toHaveLength(2);
  });

  it("disables the delete entry when there is no installer to identify", () => {
    expect(deleteButton({ canDelete: false })).toContain('disabled=""');
    expect(deleteButton({ canDelete: true })).not.toContain('disabled=""');
  });

  it("opens the dialog from the form and deletes only from the dialog", () => {
    const page = readFileSync(path.join(__dirname, "index.tsx"), "utf8");

    expect(page).toContain("onDeleteLatest={() => setConfirmDelete(true)}");
    expect(page).toContain("onConfirm={handleDeleteLatest}");
  });
});
