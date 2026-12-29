# Zoekresultaten row menu placement

## Current gap

The point and flight-plan row **Meer acties** menus use viewport-based width and positioning. A 280 px side panel can therefore contain a trigger for a 360 px menu. The [Zoekresultaten rule](../UI-rules.md#resultaten-and-zoekresultaten) caps the menu at the available panel width minus 8 px, or 360 px when there is more space.

## Planned change

- Make both row menus use the shared search-action menu treatment. Anchor each menu below its row and align its right edge inside the panel. Size it to the smaller of 360 px and panel width minus 8 px.
- Keep the menu height at the smaller of 55vh and 400 px, with vertical scrolling within the menu. Keep the last action reachable near the bottom of a short window. Check for clipping by the results list's scroll container.
- Preserve existing action order, Dutch titles, and target selection. Keep visible keyboard focus and verify that the menu stays aligned or closes when its row scrolls away, changes page, or is removed.

## Source files

- [Point result-list menu](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/index.tsx)
- [Flight-plan result-list menu](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx)
- [Shared search action menu](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu.tsx)

## Acceptance checks

- [ ] Search from the LIS header and open a point row menu and a flight-plan row menu. At a 280 px panel width, each menu is at most 272 px wide and stays inside the panel.
- [ ] Open menus on rows near the top and bottom of a short window. Reach the last action using the pointer and keyboard. Check long titles and an enlarged LIS display setting.
- [ ] Resize and scroll the panel with a row menu open. Verify that commands still apply to the row that opened the menu.
- [ ] Spot-check the overview, group, and plan-details menus after any shared changes. If the shared menu is edited, check the bottom-table action menu as well. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
