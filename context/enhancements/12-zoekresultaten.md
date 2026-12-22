# 12 - Zoekresultaten

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 4 (Resultaten and Zoekresultaten), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md) for point-detail labels

## Goal

Keep the current Zoekresultaten structure and shared action menus, and close the remaining date, token, focus, loading, and menu-cap gaps.

## Current gaps

- Overview uses `bg-slate-50` and `bg-blue-50`. Vluchtplan and Aandachtspunten both use `FaMapMarkedAlt`. Point, line, and polygon should keep consistent color or icon shapes.
- Several header buttons use `hover:bg-primary-muted` without `focus-visible`.
- Flight-plan details use `bg-slate-50`, `text-gray-500`, and `text-md`. `formatDate` returns `M/D/YYYY`. Other dates render `flightPlan.datum` raw. Dutch workflow dates use the existing formatter.
- Selected-plan row menu uses `ResultActionsList`, `rounded-lg shadow-lg`, and `max-h-[min(60vh,400px)]` instead of `SearchedResultsActionsMenu` and `min(55vh, 400px)`.
- Star icons still use `text-blue-500` / `text-gray-400`.
- Point pagination chevrons use gray text, no `type`, no `aria-label`, and no focus class.
- Loading returns `null`, which hides the workflow context. Use calm loading bars.
- Export alert is English: `No points to export.`
- Add-to-plan step 1 card uses `rounded-lg`. Error text uses `text-red-700`.
- Nested wrappers add a second scroll region around SearchedResults and the points list.

## Source files

- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/index.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/index.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/SearchedResults.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/SearchedResults.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Header.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Header.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Navigation.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/Navigation.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/PointsListRow.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Points/PointsListRow.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/Header.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/Header.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/List.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/ClickedPlan.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlansList/ClickedPlan.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Details.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Details.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Header.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/FlightPlans/FlightPlanDetails/Header.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step1/index.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step1/index.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step2/Buttons.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step2/Buttons.tsx)
- [src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/ListPointsFunctions/index.tsx](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/ListPointsFunctions/index.tsx)
- [src/Components/HomePage/Body/Left/index.tsx](../../src/Components/HomePage/Body/Left/index.tsx)

## Required changes

- [ ] Use shell/token surfaces and distinct plan vs point icons. Keep 16 px titles and counts.
- [ ] Add visible focus to points, plan-list, and plan-details header buttons.
- [ ] Format all flight-plan dates through the existing Dutch formatter. Use `text-sm` and shell caption tokens on details labels.
- [ ] Route the selected-plan row menu through `SearchedResultsActionsMenu` with the Zoekresultaten width and height caps.
- [ ] Use primary / shell muted colors on stars. Keep the existing 36 px labelled star buttons.
- [ ] Give pagination Dutch names, `type="button"`, and focus rings.
- [ ] Show `LoadingBars` while unique plans or points are loading. Keep the panel heading visible.
- [ ] Replace the export alert with a Dutch toast or inline message.
- [ ] Use `rounded-card` on the add-to-plan step 1 card and `danger` for the error text. Keep **Doorgaan** / **Toevoegen** as the primary action.
- [ ] Keep one vertical scroll region in the side panel.

## Out of scope

- Changing search query behavior
- Bufferopties, which already follow the shared card
- Resultaten, which has [its own file](02-resultaten.md)

## Verification

- Search from the header. Open overview, points, plans, plan details, group menus, add-to-plan, and buffer. Check loading, empty, selected, and error states.
- Open menus near panel edges in a 280 px panel and reach the last item.
- Follow [UI-rules.md](../UI-rules.md) section 6.
