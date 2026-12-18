# P0 · Keep the map visible above the table

[Plan](00-start-here.md) · [Workspace](03-workspace.md) · [Verification](05-verification.md)

At 1440 × 900 the workspace below the header measured 747 px. The compact table used 55vh or 495 px, leaving 252 px. The expanded table requested 90vh or 810 px. The remaining height was clamped to zero and ArcGIS suspended the view. This is reproducible without a successful basemap request.

## Implementation progress

- The table now uses the measured workspace height and a shared set of bounds. The map fills the remainder. At normal workspace heights the table keeps at least 180 px available for the map. Below 300 px, the split is 60% map and 40% table.
- Pointer and keyboard resizing use the same bounds. Pointer cancellation, window blur, closing the table and unmounting end a drag and restore the previous text-selection style. The separator exposes its size and supports arrow keys, Home and End.
- Automated tests cover the sizing examples, short and unmeasured workspaces, reopening, resizing, pointer identity and cancellation. A local Chrome test with a simulated session and loaded local basemap exercised ten open/expand/close cycles, keyboard and pointer resizing, ribbon collapse, window resizing, fullscreen, map navigation and point hit testing. The last of 40 test rows and its action remained visible after scrolling.
- In that test the 747 px workspace showed a 336 px map with the compact table and a 180 px map with the expanded table. A 58 px workspace retained a 34.8 px map and a reachable close control. The same map view remained active throughout.
- The test used simulated data and authentication. Repeat the workflow with an authenticated LIS account, actual flight data and the production map services as part of [05](05-verification.md).

## 1. Replace the two independent height calculations

Use the available height of [MapViewCompView](../../src/Components/HomePage/Body/MapViewComp/MapViewCompView.tsx) as the single reference. The [home layout](../../src/Components/HomePage/index.tsx) already accounts for the header.

- [x] Keep the container observer in [useMapSectionHeight](../../src/Components/HomePage/Body/MapViewComp/useMapSectionHeight.ts) or move it into [useMapViewBottomPanel](../../src/Components/HomePage/Body/MapViewComp/useMapViewBottomPanel.ts). Measure the content box after the header, ribbon or window changes. Avoid subtracting the header twice.
- [x] Change [panel state](../../src/Components/HomePage/Body/MapViewComp/useBottomPanelState.ts) and [panel effects](../../src/Components/HomePage/Body/MapViewComp/bottomPanelEffects.ts) from viewport units to a workspace fraction. Rename `panelVh`, setters and drag fields to match. Keep compact and expanded modes.
- [x] Extract a pure sizing helper. Return a single resolved table height for both the rendered table and drag limits. Use the following proposed defaults in CSS pixels. The divider is included in the layout budget.

```text
H = measured workspace height
closed       → table = 0, map = H
compact      → requested table = round(H × 0.55)
expanded     → requested table = round(H × 0.90)
dragged      → requested table = round(H × chosen fraction)

when H >= 300 and the table is open
  table = clamp(requested table, 120, H - 180)
  map   = H - table
```

For a positive height below 300 px, use a compact split with 60% for the map and 40% for a scrolling table. Keep a close control reachable outside the scrolling rows. While the container is unmeasured or hidden, defer calculations and preserve the last usable split. Recalculate on visibility changes.

- [x] In [MapViewBottomSection](../../src/Components/HomePage/Body/MapViewComp/MapViewBottomSection.tsx) replace the inline vh height with the resolved pixel height. Let [MapViewMapSection](../../src/Components/HomePage/Body/MapViewComp/MapViewMapSection.tsx) fill the remaining space using flex growth and `min-height: 0`. Remove conflicting inline map heights. Keep the table's content measurements current for virtualized rows.
- [x] When the table closes, remove the divider and give the full container back to the map. Retain the same MapView and layers through layout changes. Keep map fullscreen independent of table height.

## 2. Make resizing predictable

- [x] Update [drag math](../../src/Components/HomePage/Body/MapViewComp/bottomPanelResize.ts) and [listeners](../../src/Components/HomePage/Body/MapViewComp/useBottomPanelDragListeners.ts). Start from the actual clamped table height so dragging an expanded panel responds immediately. Divide pixel movement by the measured workspace height. Dragging upward increases the table.
- [x] Use the same constraints for pointer, keyboard and expand actions. Support pointer cancellation, release outside the divider and cleanup on unmount. Remove text selection suppression when dragging stops.
- [x] Make the separator focusable with a visible focus style, an accessible name and current/minimum/maximum values. Up and Down change table height in small steps. Home and End go to the bounds. Preserve a clear path to close the table.
- [x] Reapply the chosen fraction after a window resize or ribbon collapse. Reset to the matching preset only on explicit compact or expand changes. Verify the rendered canvas follows the container before adding any SDK-specific resize workaround.

## 3. Test the arithmetic and the browser

| Workspace height | Mode | Expected table | Expected map |
| ---: | --- | ---: | ---: |
| 747 | Closed | 0 | 747 |
| 747 | Compact | 411 | 336 |
| 747 | Expanded | 567 | 180 |
| 747 | Drag below minimum | 120 | 627 |
| 300 | Expanded | 120 | 180 |
| 250 | Short workspace | 100 | 150 |

- [x] Unit-test these rows, fractional rounding, extreme pointer positions, unmeasured height and reopening. Confirm that positive measured heights always produce a positive map size and both sections fit exactly.
- [ ] Repeat closed → compact → expanded → drag → closed ten times with a loaded map. Toggle the ribbon, side panels and fullscreen during the cycle. Check pan, zoom, point selection and table scrolling after each change.
- [ ] At 1440 × 900 confirm the visible map no longer reaches zero or stays suspended. Check the lower edge of the table, row count and last-row actions for clipping. Log results in [05](05-verification.md).
