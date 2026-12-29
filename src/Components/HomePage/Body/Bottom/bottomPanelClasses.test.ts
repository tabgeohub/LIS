import { describe, expect, it } from "vitest";
import {
  DRAG_COLUMN_LABEL,
  GEOMETRY_MORE_TITLE,
  MORE_ACTIONS_LABEL,
  PLAN_VIEW_TABS,
  actionRowButtonClass,
  actionRowDescriptionClass,
  actionRowIconClass,
  actionRowTitleClass,
  detailLabelClass,
  geometryTypeLabel,
  horizontalScrollButtonClass,
  plansActionCardClass,
  plansTabClass,
  plansTabListClass,
  pointActionCardClass,
  pointsTabCountClass,
  pointsTabListClass,
  rowIconButtonClass,
  starButtonLabel,
  tableActionMenuClass,
  tableCellClass,
  tableColumnLabel,
  tableHeaderButtonClass,
  tableHeaderClass,
} from "./bottomPanelClasses";

describe("table action menu shell", () => {
  it("stays anchored above the table as a 10 px jubilation card", () => {
    expect(tableActionMenuClass).toContain("absolute");
    expect(tableActionMenuClass).toContain("bottom-full");
    expect(tableActionMenuClass).toContain("right-4");
    expect(tableActionMenuClass).toContain("z-10");
    expect(tableActionMenuClass).toContain("max-w-80");
    expect(tableActionMenuClass).toContain("bg-white");
    expect(tableActionMenuClass).toContain("border-border");
    expect(tableActionMenuClass).toContain("rounded-card");
    expect(tableActionMenuClass).toContain("shadow-jubilation");
    expect(tableActionMenuClass).toContain("overflow-y-auto");
    expect(tableActionMenuClass).toMatch(/max-h-/);
    expect(tableActionMenuClass).not.toContain("rounded-control");
    expect(tableActionMenuClass).not.toContain("shadow-sm");
  });
});

describe("points table chrome", () => {
  it("lets a narrow tab row scroll instead of clipping labels", () => {
    expect(pointsTabListClass).toContain("overflow-x-auto");
    expect(pointsTabListClass).not.toContain("overflow-hidden");
    expect(pointsTabListClass).toContain("min-w-0");
    expect(pointsTabListClass).toContain("max-w-full");
  });

  it("draws table-tab count chips at 16 px with tabular numbers", () => {
    expect(pointsTabCountClass).toContain("text-sm");
    expect(pointsTabCountClass).toContain("leading-[22px]");
    expect(pointsTabCountClass).toContain("tabular-nums");
    expect(pointsTabCountClass).not.toContain("text-xs");
  });

  it("uses the shared quiet button at 16 px for scroll controls", () => {
    expect(horizontalScrollButtonClass).toContain("quiet-button");
    expect(horizontalScrollButtonClass).not.toContain("text-xs");
    expect(horizontalScrollButtonClass).not.toContain("hover:bg-gray-100");
  });
});

describe("draggable table header", () => {
  it("renders headings at 16 px on a sticky white row", () => {
    expect(tableHeaderClass).toContain("text-sm");
    expect(tableHeaderClass).toContain("sticky");
    expect(tableHeaderClass).toContain("top-0");
    expect(tableHeaderClass).toContain("bg-white");
    expect(tableHeaderClass).not.toContain("text-[12px]");
    expect(tableHeaderClass).not.toContain("text-xs");
  });

  it("gives drag and remove a visible focus ring", () => {
    expect(tableHeaderButtonClass).toContain("focus-visible:outline-primary");
    expect(tableHeaderButtonClass).toContain("rounded-control");
    expect(tableHeaderButtonClass).toContain("size-9");
  });
});

describe("table row icon buttons", () => {
  it("matches the search-result icon button", () => {
    expect(rowIconButtonClass).toBe(
      "grid size-9 shrink-0 place-items-center rounded-control hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    );
  });

  it("uses the existing star and more labels", () => {
    expect(starButtonLabel(false)).toBe("Selecteren");
    expect(starButtonLabel(true)).toBe("Selectie opheffen");
    expect(MORE_ACTIONS_LABEL).toBe("Meer acties");
    expect(GEOMETRY_MORE_TITLE).toBe("Geometrie-acties nog niet beschikbaar");
    expect(DRAG_COLUMN_LABEL).toBe("Kolom verslepen");
  });
});

describe("Dutch table labels", () => {
  it("maps raw point and geometry column keys to Dutch headers", () => {
    expect(tableColumnLabel("latitude")).toBe("Breedtegraad");
    expect(tableColumnLabel("longitude")).toBe("Lengtegraad");
    expect(tableColumnLabel("activiteit_id")).toBe("Activiteit");
    expect(tableColumnLabel("organisatie_id")).toBe("Organisatie");
    expect(tableColumnLabel("omschrijving")).toBe("Omschrijving");
    expect(tableColumnLabel("type")).toBe("Type");
    expect(tableColumnLabel("points_count")).toBe("Aantal punten");
    expect(tableColumnLabel("Vluchtnummer")).toBe("Vluchtnummer");
  });

  it("maps polygon and line to Veelhoek and Lijn", () => {
    expect(geometryTypeLabel("polygon")).toBe("Veelhoek");
    expect(geometryTypeLabel("line")).toBe("Lijn");
  });
});

describe("plans view tabs", () => {
  it("uses Dutch suffixes on the related plan tabs", () => {
    expect(PLAN_VIEW_TABS.map((tab) => tab.label)).toEqual([
      "Details",
      "Gps_tracks (gerelateerd)",
      "Gps_locaties (gerelateerd)",
      "Waypoints (gerelateerd)",
      "Tracks (gerelateerd)",
    ]);
    expect(PLAN_VIEW_TABS.map((tab) => tab.value)).toEqual([
      "Details",
      "Gps_tracks",
      "Gps_locaties",
      "Waypoints",
      "Tracks",
    ]);
  });

  it("scrolls the tab row and draws the active tab at 16 px", () => {
    expect(plansTabListClass).toContain("overflow-x-auto");
    expect(plansTabListClass).not.toContain("overflow-hidden");
    const active = plansTabClass(true);
    expect(active).toContain("text-sm");
    expect(active).toContain("bg-white");
    expect(active).toContain("text-primary");
    expect(active).not.toContain("text-xs");
    expect(plansTabClass(false)).toContain("text-text-muted");
  });

  it("draws detail labels at 16 px", () => {
    expect(detailLabelClass).toContain("text-sm");
    expect(detailLabelClass).not.toContain("text-xs");
    expect(detailLabelClass).not.toContain("text-gray-500");
  });
});

describe("table action rows", () => {
  it("keeps titles fully visible at 16 px", () => {
    expect(actionRowTitleClass).toContain("text-sm");
    expect(actionRowTitleClass).toContain("font-semibold");
    expect(actionRowTitleClass).not.toContain("text-[14px]");
    expect(actionRowTitleClass).not.toContain("truncate");
    expect(actionRowTitleClass).not.toContain("line-clamp");
    expect(actionRowDescriptionClass).toContain("text-sm");
    expect(actionRowDescriptionClass).not.toContain("text-[12px]");
    expect(actionRowDescriptionClass).not.toContain("text-xs");
  });

  it("uses a button row with a visible focus ring and 36 px icon tile", () => {
    expect(actionRowButtonClass).toContain("w-full");
    expect(actionRowButtonClass).toContain("text-left");
    expect(actionRowButtonClass).toContain("hover:bg-primary-muted");
    expect(actionRowButtonClass).toContain("focus-visible:outline-primary");
    expect(actionRowButtonClass).toContain("min-h-11");
    expect(actionRowIconClass).toContain("size-9");
    expect(actionRowIconClass).toContain("rounded-control");
  });

  it("keeps both menus on a 10 px jubilation card inside the panel", () => {
    for (const card of [plansActionCardClass, pointActionCardClass]) {
      expect(card).toContain("bg-white");
      expect(card).toContain("border-border");
      expect(card).toContain("rounded-card");
      expect(card).toContain("shadow-jubilation");
      expect(card).not.toContain("rounded-control");
      expect(card).not.toContain("shadow-sm");
      expect(card).not.toContain("border-gray-300");
    }
    expect(plansActionCardClass).toContain("absolute");
    expect(plansActionCardClass).toContain("top-10");
    expect(plansActionCardClass).toContain("right-0");
    expect(plansActionCardClass).toContain("w-80");
    expect(pointActionCardClass).toContain("fixed");
    expect(pointActionCardClass).toContain("z-50");
    expect(pointActionCardClass).toContain("w-64");
  });
});

describe("table cells", () => {
  it("lets long values wrap instead of forcing nowrap", () => {
    expect(tableCellClass).toContain("whitespace-normal");
    expect(tableCellClass).toContain("break-words");
    expect(tableCellClass).not.toContain("whitespace-nowrap");
  });
});
