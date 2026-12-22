# 11 - Bottom tables

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 4 (Bottom tables), and 6

## Goal

Keep table sizing, tabs, sticky headers, and map-selection sync, and bring labels, menus, elevation, and wrapping onto the table rules.

## Current gaps

- Geometry more-action title and accessible name are `Geometry actions coming soon`.
- Column drag `aria-label` is `Drag column`.
- Point headers expose raw keys such as `latitude`, `longitude`, `activiteit_id`, and `organisatie_id`. Geometry type prints raw `polygon` / line.
- Plan tabs use English suffixes: `Gps_tracks (related)`, `Gps_locaties (related)`, `Waypoints (related)`, `Tracks (related)`.
- Table frame and active tab use `shadow-sm`. Action menus use `rounded-control` (8 px) and `shadow-sm`. Rules ask for 10 px menus, jubilation shadow, and 36 px icon tiles.
- Dock actions use `quiet-button p-1` instead of 36 px icon buttons. Title is `text-lg font-medium` instead of 600.
- Data cells use `whitespace-nowrap`. Long names should wrap, or the full value must stay available. Horizontal scroll stays scoped to the table.
- Filter icon uses `text-gray-500`.

## Source files

- [src/Components/HomePage/Body/Bottom/bottomPanelClasses.ts](../../src/Components/HomePage/Body/Bottom/bottomPanelClasses.ts)
- [src/Components/HomePage/Body/Bottom/Head.tsx](../../src/Components/HomePage/Body/Bottom/Head.tsx)
- [src/Components/HomePage/Body/Bottom/PointsView/common/PointsViewTableFrame.tsx](../../src/Components/HomePage/Body/Bottom/PointsView/common/PointsViewTableFrame.tsx)
- [src/Components/HomePage/Body/Bottom/PointsView/common/components/TabButtons.tsx](../../src/Components/HomePage/Body/Bottom/PointsView/common/components/TabButtons.tsx)
- [src/Components/HomePage/Body/Bottom/PointsView/common/components/DraggableTableHeader.tsx](../../src/Components/HomePage/Body/Bottom/PointsView/common/components/DraggableTableHeader.tsx)
- [src/Components/HomePage/Body/Bottom/PointsView/PointsTable/index.tsx](../../src/Components/HomePage/Body/Bottom/PointsView/PointsTable/index.tsx)
- [src/Components/HomePage/Body/Bottom/PointsView/GeometriesTable/index.tsx](../../src/Components/HomePage/Body/Bottom/PointsView/GeometriesTable/index.tsx)
- [src/Components/HomePage/Body/Bottom/common/MenuItem.tsx](../../src/Components/HomePage/Body/Bottom/common/MenuItem.tsx)
- [src/Components/HomePage/Body/Bottom/ClickedTableFunctions/BottomTableActionItem.tsx](../../src/Components/HomePage/Body/Bottom/ClickedTableFunctions/BottomTableActionItem.tsx)
- [src/Components/HomePage/Body/Bottom/bottomPanelClasses.test.ts](../../src/Components/HomePage/Body/Bottom/bottomPanelClasses.test.ts)

## Required changes

- [ ] Replace English titles, drag labels, raw column keys, geometry types, and plan-tab suffixes with Dutch labels. Map polygon/line to **Veelhoek** / **Lijn**.
- [ ] If geometry more-actions are still unavailable, use a Dutch disabled label and keep the control named.
- [ ] Restyle table menus to 10 px radius, jubilation shadow, 16 px semibold titles, and 36 px icon tiles. Keep the toolbar menu opening above the trigger at 320 px max width.
- [ ] Use 36 px icon buttons in the table dock header. Set the dock title to 600 weight.
- [ ] Remove shadows from the in-surface table frame and active tab. Keep the white active tab and blue underline.
- [ ] Allow long cell values to wrap, or keep the full value available on the cell. Keep horizontal scroll inside the table.
- [ ] Use token muted color on the filter icon.
- [ ] Update `bottomPanelClasses.test.ts` where it currently locks the English geometry title.

## Out of scope

- Changing compact/expanded table fractions or the 180 px map / 120 px table clamps
- Adding new table actions

## Verification

- Open Aandachtspunten, Geometrieën, and Vluchtplan tables from search or a workflow. Resize, collapse, sort, star, and open row menus.
- Confirm map highlight stays synced to table selection.
- Follow [UI-rules.md](../UI-rules.md) section 6.
