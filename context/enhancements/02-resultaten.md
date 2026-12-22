# 2 - Resultaten

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 4 (Resultaten and Zoekresultaten), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md) if point-detail fields or `DefaultPointItem` are reused

## Goal

Restyle Resultaten to the same compact search-list and action-menu language already used in Zoekresultaten, with 16 px text, token colors, named keyboard actions, and distinct empty feedback.

## Current gaps

- Point rows use `hover:bg-neutral-100`, `text-gray-800`, `text-gray-500`, `text-blue-500`, and `text-gray-400`.
- Star, details, and more actions are `<span>` / SVG click handlers without buttons, Dutch names, or focus.
- The list frame is `border rounded shadow`. Flat lists use a light border.
- The header menu is `rounded-lg … shadow-lg` with `ResultActionsList`. Zoekresultaten uses `SearchedResultsActionsMenu`: 10 px radius, 6 px padding, 36 px icon tiles, 16 px semibold titles, jubilation shadow, max width `min(360px, available − 8px)`, max height `min(55vh, 400px)`.
- Header title is `text-sm` instead of the standard side-panel `text-lg` 600 / 24 px line height.
- Point-details popup has a custom shadow, no 10 px radius, and a 250 px max width. Actions need to remain reachable in a 280 px panel.
- Pagination chevrons use gray text, no accessible names, and no focus styles. The footer always shows page 1 of 1.
- Empty results show `Resultaten (0)` and an empty bordered list, with no empty-state message.
- Point detail fields print internal keys such as `latitude` and `activiteit_id`.

## Source files

- [src/Components/HomePage/Body/Left/Common/ResultTab/index.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/index.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointRow.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointRow.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsListFrame.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsListFrame.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsHeader.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsHeader.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsFooter.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabPointsFooter.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabClickedPointPopup.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ResultTabClickedPointPopup.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/ListPointsFunctions/index.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/ListPointsFunctions/index.tsx)
- [src/Components/HomePage/Body/Left/Common/ResultTab/PointDetails.tsx](../../src/Components/HomePage/Body/Left/Common/ResultTab/PointDetails.tsx)
- [src/Components/HomePage/Body/Left/Common/PointDetailsPanel.tsx](../../src/Components/HomePage/Body/Left/Common/PointDetailsPanel.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/shared/SearchedResultsActionsMenu.tsx)
- [src/Components/Common/PanelActionButtons.tsx](../../src/Components/Common/PanelActionButtons.tsx)

## Required changes

- [ ] Rebuild result rows with token hover/selected fills, 16 px labels, and the established compact edit, delete, observation, and add-to-plan actions.
- [ ] Turn star, details, and more into buttons with Dutch accessible names, 36 px targets where they are icon actions, and visible focus.
- [ ] Replace list `shadow` with a light border. Keep one vertical scroll region in the panel.
- [ ] Reuse `SearchedResultsActionsMenu` (or the same chrome) for Resultaten overview and row menus. Keep original action titles.
- [ ] Use `text-lg` 600 for the Resultaten heading if it is the panel title; keep counts tabular.
- [ ] Give the details popup a 10 px bordered menu/card treatment and keep the last action reachable at 280 px.
- [ ] Add Dutch accessible names and focus to pagination. Hide pagination when there is only one page, or keep it only if the product still needs the control.
- [ ] Add empty-state copy that distinguishes no results from a filtered empty list.
- [ ] Show Dutch field labels in point details. Keep 16 px labels and values.

## Out of scope

- Changing which points appear in Resultaten
- Buffer behavior, which already uses the shared Bufferopties card
- Zoekresultaten, except for reusing its menu chrome

## Verification

- Open Resultaten from a map selection or table action. Check loading, empty, selected, starred, details, and more-menu states.
- Open the overview menu in a 280–320 px panel and reach the last item.
- Confirm map highlight still follows row hover and click.
- Follow [UI-rules.md](../UI-rules.md) section 6.
