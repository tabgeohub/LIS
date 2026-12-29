import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { AttachmentType } from "Types/finished_plans";
import PlanAttachmentGrid from "Components/Voorbereiding/SelectedPoint/ViewPlans/PlanAttachmentGrid";
import ImageGallery from "./ImageGallery";

// The dialog uses a portal, which the node test environment cannot render.
vi.mock("Components/Common/ImageGalleryLightModal", () => ({
  ImageGalleryLightModal: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

const attachments = [11, 12, 13].map(
  (id) => ({ id, url: `https://example.test/${id}.jpg`, location: "5.1,52.1" }) as AttachmentType
);

const renderGallery = (handlers: { onDelete?: () => void; onShowLocation?: () => void } = {}) =>
  renderToStaticMarkup(
    <ImageGallery
      isOpen
      setIsOpen={() => {}}
      attachments={attachments}
      activeIndex={1}
      setActiveIndex={() => {}}
      {...handlers}
    />
  );

const buttonNames = (html: string) =>
  (html.match(/<button[^>]*>/g) ?? []).map((tag) => tag.match(/aria-label="([^"]*)"/)?.[1]);

describe("Fotoweergave", () => {
  it("names every control in Dutch and offers each thumbnail as a button", () => {
    const names = buttonNames(renderGallery({ onDelete: () => {}, onShowLocation: () => {} }));

    expect(names.sort()).toEqual([
      "Foto 1",
      "Foto 2",
      "Foto 3",
      "Foto verwijderen",
      "Fotoweergave sluiten",
      "Toon locatie op kaart",
      "Volgende foto",
      "Vorige foto",
    ]);
  });

  it("marks only the shown photo as current", () => {
    const current = renderGallery().match(/<button[^>]*aria-current="true"[^>]*>/g);

    expect(current).toHaveLength(1);
    expect(current?.[0]).toContain('aria-label="Foto 2"');
  });

  it("leaves delete and location out of the read-only viewer", () => {
    const names = buttonNames(renderGallery());

    expect(names).not.toContain("Foto verwijderen");
    expect(names).not.toContain("Toon locatie op kaart");
  });

  it("gives every control a visible focus style", () => {
    const html = renderGallery({ onDelete: () => {}, onShowLocation: () => {} });
    const tags = html.match(/<button[^>]*>/g) ?? [];

    expect(tags.filter((tag) => !tag.includes("focus-visible:outline"))).toEqual([]);
  });

  it("opens the read-only viewer from keyboard-reachable photos", () => {
    const html = renderToStaticMarkup(
      <PlanAttachmentGrid attachments={attachments} onImageClick={() => {}} />
    );

    expect(buttonNames(html)).toEqual(["Foto 1 openen", "Foto 2 openen", "Foto 3 openen"]);
  });
});
