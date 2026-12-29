import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "../../../..");

function readSrc(relativePath: string) {
  return readFileSync(path.join(srcRoot, relativePath), "utf8");
}

describe("bottom tables chrome", () => {
  it("uses 36 px dock buttons and a 600-weight title", () => {
    const head = readSrc("Components/HomePage/Body/Bottom/Head.tsx");

    expect(head).toContain("tableHeaderButtonClass");
    expect(head).toContain("font-semibold");
    expect(head).not.toContain("quiet-button p-1");
    expect(head).not.toContain("font-medium");
  });

  it("drops in-surface shadows and keeps the white active tab underline", () => {
    const frame = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/common/PointsViewTableFrame.tsx"
    );
    const tabs = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/common/components/TabButtons.tsx"
    );

    expect(frame).not.toContain("shadow-sm");
    expect(tabs).not.toContain("shadow-sm");
    expect(tabs).toContain("bg-white");
    expect(tabs).toContain("bg-primary");
  });

  it("shows Dutch headers, drag labels, wrapped cells, and token filter color", () => {
    const header = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/common/components/DraggableTableHeader.tsx"
    );
    const points = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/PointsTable/index.tsx"
    );
    const geometries = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/GeometriesTable/index.tsx"
    );
    const plans = readSrc(
      "Components/HomePage/Body/Bottom/PointsView/FlightPlansTable/Data.tsx"
    );

    expect(header).toContain("DRAG_COLUMN_LABEL");
    expect(header).toContain("tableColumnLabel");
    expect(header).toContain("text-text-muted");
    expect(header).not.toContain("Drag column");
    expect(header).not.toContain("text-gray-500");
    expect(points).toContain("tableCellClass");
    expect(points).not.toContain("whitespace-nowrap");
    expect(geometries).toContain("geometryTypeLabel");
    expect(geometries).toContain("tableCellClass");
    expect(geometries).not.toContain("whitespace-nowrap");
    expect(plans).toContain("tableCellClass");
    expect(plans).toContain('../../bottomPanelClasses');
    expect(plans).not.toContain("whitespace-nowrap");
    expect(plans).not.toContain('../../../bottomPanelClasses');
  });

  it("lets the toolbar menu paint above the clipped table panel", () => {
    const bottom = readSrc("Components/HomePage/Body/Bottom/index.tsx");
    const section = readSrc(
      "Components/HomePage/Body/MapViewComp/MapViewBottomSection.tsx"
    );

    expect(bottom).toContain("overflow-visible");
    expect(bottom).not.toContain("flex flex-col overflow-hidden");
    expect(section).toContain("overflow-visible");
    expect(section).not.toContain("overflow-hidden");
  });

  it("keeps plan toolbar actions in the shared menu instead of a nested card", () => {
    const plansList = readSrc(
      "Components/HomePage/Body/Bottom/ClickedTableFunctions/PlansList.tsx"
    );

    expect(plansList).not.toContain("plansActionCardClass");
    expect(plansList).toContain("MenuItem");
  });

  it("puts menu icons in 36 px tiles", () => {
    const menuItem = readSrc(
      "Components/HomePage/Body/Bottom/common/MenuItem.tsx"
    );
    const actionItem = readSrc(
      "Components/HomePage/Body/Bottom/ClickedTableFunctions/BottomTableActionItem.tsx"
    );

    expect(menuItem).toContain("actionRowIconClass");
    expect(actionItem).toContain("actionRowIconClass");
  });
});
