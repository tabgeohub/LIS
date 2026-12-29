import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { AttachmentType } from "Types/finished_plans";
import FotoDeleteModal from "./FotoDeleteModal";

// The dialog uses a portal, which the node test environment cannot render.
vi.mock("Components/Common/Modal", () => ({
  default: ({ isOpen, children }: { isOpen: boolean; children: ReactNode }) =>
    isOpen ? <div>{children}</div> : null,
}));

const attachments = [11, 12, 13].map(
  (id) => ({ id, url: `https://example.test/foto-${id}.jpg` }) as AttachmentType
);

const renderModal = (attachmentId: number | null, deleting = false) =>
  renderToStaticMarkup(
    <FotoDeleteModal
      attachments={attachments}
      attachmentId={attachmentId}
      deleting={deleting}
      onClose={() => {}}
      onConfirm={() => {}}
    />
  );

describe("Foto verwijderen bevestigen", () => {
  it("shows the number and thumbnail of the photo that will be deleted", () => {
    const html = renderModal(12);

    expect(html).toContain("Foto 2 van 3");
    expect(html).toContain("foto-12.jpg");
    expect(html).not.toContain("foto-11.jpg");
    expect(html).toContain("niet ongedaan");
  });

  it("stays closed without a chosen photo or once the photo is gone", () => {
    expect(renderModal(null)).toBe("");
    expect(renderModal(99)).toBe("");
  });

  it("blocks both dialog actions while deletion is pending", () => {
    expect(renderModal(12, true).match(/<button[^>]*disabled=""[^>]*>/g)).toHaveLength(2);
  });

  it("asks for confirmation before the gallery delete reaches the handler", () => {
    const grid = readFileSync(path.join(__dirname, "FotoAttachmentGrid.tsx"), "utf8");
    const gallery = grid.slice(grid.indexOf("<ImageGallery"), grid.indexOf("<FotoDeleteModal"));

    expect(gallery).toContain("onDelete={setPendingDeleteId}");
    expect(gallery).not.toContain("input.onDelete");
  });
});
