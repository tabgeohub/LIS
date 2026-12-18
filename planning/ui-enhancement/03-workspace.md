# P1 · Ribbon, map controls and side panels

[Plan](00-start-here.md) · [Map sizing](02-map-and-table.md) · [Workflows](04-workflows.md)

**Goal** — Keep the map dominant. A user should be able to start a flight plan, switch tools, find filters and get back to the map without horizontal scrolling at common desktop sizes.

## Implementation progress

- Continued on `new-style-tst` without merging `tst-main` and without starting [04](04-workflows.md). The preparation ribbon now measures its available width, keeps creation, drawing, a new flight plan and filters visible first, and moves the remaining commands into **Meer** in original order. Deletion stays last in that menu, behind a separator. Compact labels are display-only; tooltips and accessible names keep the full wording.
- At 1440, 1366, 1280 and 1024 px the four desktop ribbons fit without a horizontal scrollbar and without overlapping the collapse control. Voorbereiding stayed 88 px high. Nabewerking and Tools stayed about 105 px because their longer labels wrap onto two lines. At 1440 and 1366, **Meer** held Vluchtplan informatie and Vluchtplan verwijderen. At 1280 it also held Aandachtspunt toevoegen. Escape closed the menu and returned focus to **Meer**. Opening Vluchtplan informatie from the menu selected that tool and marked **Meer**.
- Side panels start at 360 px, resize with the keyboard and pointer, and keep a map reserve. With both panels open at 1440 px the map stayed 240 px wide when the left panel was expanded to its maximum. Hiding the right panel increased map space and kept the selected Timeslider plan. At 500 px both panel toggles asked to collapse a panel to make room for the map. Closing the left drawer returned the map to the full workspace width. The filter panel kept its last field and Filteren action above the footer.
- Map chrome uses 36 px controls. Legend opens the layer list, the basemap panel closes with Escape and restores focus, and fullscreen targets the map section. Escape now leaves that fullscreen view. With the table expanded the map stayed 180 px high and the basemap cluster moved right of the stacked controls.
- Frontend tests passed: 29 files, 108 tests. Browser checks used a signed-out local app plus a browser-local layout user. Protected APIs returned 401, so Timeslider reload, search results and a real login remain unverified. After the session expired, the map view unmounted and did not remount until a real session is ready. Repeat the map, selection and command checks with an authenticated LIS account in [05](05-verification.md).

## 1. Fit the preparation ribbon

At 1440 px the preparation ribbon exceeded its available width by 333 px. The other three workspaces fit in the same test. Keep the four text tabs, group captions, blue selection and collapsible ribbon.

- [ ] Inventory the visible, disabled, persistent and destructive commands for each role. Preserve all command IDs, icons and handlers in [headTabDefinitions](../../src/Components/HomePage/Head/headTabDefinitions/) and [HeadButtonsVoorbereiding](../../src/Components/HomePage/Head/HeadButtonsVoorbereiding.tsx). Keep the full action wording for tooltips, accessible names and logs.
- [x] Add optional compact display text in [content.json](../../src/constants/content.json) and [RibbonToolBtn](../../src/Components/HomePage/Head/Common/RibbonToolBtn.tsx). Keep contextual labels scoped to this ribbon. Leave shared form titles and confirmation text intact.

| Existing label | Proposed display text |
| --- | --- |
| Aandachtspunt aanmaken | Nieuw aandachtspunt |
| Tekengereedschap | Tekenen |
| Vluchten-template | Vluchten-template |
| Vluchtplan aanmaken | Nieuw vluchtplan |
| Vluchtplan hergebruiken | Hergebruiken |
| Vluchtplan voorbereiding afronden | Voorbereiding afronden |
| Aandachtspunt toevoegen aan vluchtplan | Aandachtspunt toevoegen |
| Vluchtplan verwijderen | Vluchtplan verwijderen |
| Vluchtplan informatie | Vluchtplaninformatie |
| Aandachtspunten filteren | Filteren |
| Herstel filter | Herstel filter |

- [x] Adjust [ribbonStyles](../../src/Components/HomePage/Head/Common/ribbonStyles.ts) and [shared CSS](../../src/index.css). Aim for a 44 px navigation row, 88–96 px ribbon at normal desktop zoom, 20–24 px icons and one or two lines of readable text. Allow extra height under text enlargement. Reserve space for the collapse button.
- [x] Measure the available ribbon width after layout and font loading. Keep creation, drawing, new flight plan and filters visible first. Move lower-priority actions such as information, reuse and deletion into **Meer** as needed. Keep deletion separate in the menu and retain confirmation. Reserve the menu button width when calculating fit.
- [x] Use one command definition and execution path for inline and overflow controls. Respect disabled and selected states. Preserve [CommonTabBtn](../../src/Components/HomePage/Head/Common/CommonTabBtn.tsx) side effects without double logging. Indicate when the active tool is under Meer. Keep a focused command reachable if the layout changes.
- [x] Let Escape close the overflow and restore focus. Keep it outside the scroll container's clipping boundary. Retain horizontal scrolling as an emergency fallback at extreme zoom. Update [ribbon tests](../../src/Components/HomePage/Head/Common/ribbonStyles.test.ts) to check reachability, selection and fallback behavior as sizing changes.
- [x] On [Pages](../../src/Components/HomePage/Head/Common/Pages.tsx), keep one selected tab in the tab order and preserve arrow, Home and End behavior. Check the search field, account menu and ribbon collapse focus return. Verify Timeslider dates and range controls stay usable as search space contracts.

**Check** — On each of Voorbereiding, Nabewerking, Tools and Timeslider at 1366 and 1440 px, the normal desktop ribbon fits without dragging a scrollbar. Verify all commands once from their visible location and again after resizing. At 1280 px and high zoom, no command disappears or overlaps the collapse control.

## 2. Organize map controls

Use [mapChromeStyles](../../src/Components/HomePage/Body/MapViewComp/mapChromeStyles.ts), [MapViewOverlays](../../src/Components/HomePage/Body/MapViewComp/MapViewOverlays.tsx) and [the map section](../../src/Components/HomePage/Body/MapViewComp/MapViewMapSection.tsx) as the shared layout boundary. Preserve pointer interaction with the map between controls.

| Position | Contents | Detail |
| --- | --- | --- |
| Top left | Sidebar toggle and ArcGIS zoom | Align to one edge and keep a visible gap. |
| Top right | Fullscreen | Reflect the actual fullscreen target. Handle rejected requests and Escape. |
| Bottom left | Basemap selector and access to legend | Keep selected thumbnail, label and visibility toggle in sync. Provide a fallback when the thumbnail fails. |
| Bottom right | Attribution and any existing scale or coordinate display | Keep required credits visible above the table. New readouts are optional follow-up work. |

- [x] Use one control size in the 36–40 px range, consistent borders, 6–8 px gaps and a visible focus outline. Scope SDK styling to the viewer and preserve Dutch names for zoom controls.
- [x] At the 180 px minimum map height, check the stacked controls against the basemap button. Move the selector horizontally or compact the cluster before overlap. Keep the basemap panel and popup actions inside the visible map with internal scrolling where needed.
- [x] Check [fullscreen](../../src/Components/HomePage/Body/MapViewComp/MapFullscreenButton.tsx), [basemap widget](../../src/Components/HomePage/Body/MapViewComp/BasemapWidget.tsx), feature popups and the status message from [01](01-session-and-basemap.md) together. A visible dialog must remain reachable in fullscreen.

## 3. Replace percentage-based drawer layout

- [x] In [ResizableSidebarPanel](../../src/Components/HomePage/Body/Common/ResizableSidebarPanel.tsx), [left layout](../../src/Components/HomePage/Body/Left/Common/Layout/index.tsx) and [panel styles](../../src/Components/HomePage/Body/Left/Common/leftPanelStyles.ts), replace the 91% body and 8% absolute footer with a full-height column. Keep heading and footer in normal flow. Give the center region the remaining height and one scroll container.
- [x] Start around 360 px on desktop, within a suggested 340–380 px default range. Preserve user resizing. Clamp both drawers together against available width so the center map stays operable. When two cannot fit, offer a clear switch between panels without discarding drafts or active selection.
- [x] Keep bottom utility tabs and workflow actions separate and reachable. Provide keyboard resizing and a visible drag target. Test long labels, results, layer trees, validation messages and the right-side details panel.

**Check** — Open each drawer alone and together with the table expanded. Resize the window, collapse the ribbon, focus the final field and close the drawers. The map stays interactive, the selected item survives and the final action remains reachable.
