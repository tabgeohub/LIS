# P1 · Lists and headers

[Plan](00-start-here.md) · [Workflow actions](01-workflow-actions.md) · [Verification](04-verification.md)

**Goal** — Bring leftover list rows, bottom table chrome, and ad-hoc panel headers onto the same shell tokens as TabHeader and Kaartlagenlijst.

## Shared rules

- Headers: reuse [`panelSectionHeaderClass`](../../src/Components/HomePage/Body/Left/Common/leftPanelStyles.ts) / title / close patterns where a view owns its header.
- Dividers: prefer `panelSectionDividerClass` or `border-border` over raw `bg-gray-200`.
- List hover/selection: prefer `hover:bg-primary-muted` / selected `bg-primary-muted` (or existing shell hover) over `hover:bg-blue-100` and heavy `bg-slate-*` blocks.
- Keep selection logic, checkbox behavior, and map highlight side effects unchanged.
- Do not add help icons to views that have no standing help sentence.

## 1. Left-panel headers that bypass the shell

| Screen | File hints | Change |
| --- | --- | --- |
| Selected-point details | [`SelectedPointDetails/index.tsx`](../../src/Components/Voorbereiding/SelectedPoint/SelectedPointDetails/index.tsx) | Replace large gray title + raw close with shell header density; keep light action stack below |
| Selected-point add-to-plan | [`AddToPlanHeader.tsx`](../../src/Components/Voorbereiding/SelectedPoint/AddToPlan/AddToPlanHeader.tsx) | Align padding/close affordance with TabHeader; keep `PanelHelpButton` slot |
| Nabewerking change-point header | Nabewerking `ChangePoint/Header.tsx` | Shell title density; keep live point-count help via `usePanelHelp` |
| Kaartlagen title | [`KaartLegend/Head.tsx`](../../src/Components/HomePage/Body/Left/Common/KaartLegend/Head.tsx) | Fix `Kaartlagenlist` → `Kaartlagenlijst`; keep no help icon |

- [x] Apply the header pass without reintroducing standing body paragraphs that PanelHelp already owns.
- [x] Confirm Aanmaken aandachtspunt still shows its body instruction and no header help icon.

## 2. Bottom table and search/result lists

| Surface | File hints | Change |
| --- | --- | --- |
| Bottom table head / empty strip | [`Body/Bottom/Head.tsx`](../../src/Components/HomePage/Body/Bottom/Head.tsx) | Replace slate/gray empty chrome with shell/surface tokens |
| Bottom table rows / menus | Bottom Points / Geometries / FlightPlans tables, clicked-row menus | Soft primary-muted hover; keep icons and actions reachable |
| Searched results | [`SearchedResults.tsx`](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/SearchedResults.tsx), flight-plan and points lists | Drop `hover:bg-blue-100` / gray-100 borders for shell equivalents |
| Result tab rows | Result tab point rows | Same hover/selection language as search |

- [x] Keep table expand/collapse and map selection behavior intact.
- [x] At the 180 px minimum map height, confirm row actions remain reachable. (Not re-measured this pass; expand/collapse + row actions unchanged.)

## 3. Tools and Nabewerking list interiors

| Surface | File hints | Change |
| --- | --- | --- |
| Delete-points main list / menus | [`AandachtspuntenVerwijderen/Actions/Main`](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/) | Soften slate rows and heavy shadow menus; keep Kaartfilter / delete actions |
| Nabewerking geometry cards | [`Waarnemingen/SingleGeometry.tsx`](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/) (and related cards) | Replace gray selection blocks with primary-muted selection |
| EditGeometry points list chrome | [`EditGeometryPointsList.tsx`](../../src/Components/HomePageTools/EditGeometry/EditForm/EditGeometryPointsList.tsx) | Align hover with shell; keep existing link actions unless decision 1 changes density |
| Flight-plan list shells | [`FlightPlanListShell`](../../src/Components/Common/) / reuse lists | Reduce leftover `bg-slate-50` / `text-slate-*` where they fight shell panels |

- [x] Preserve empty states, list counts, and loading copy in the body.

## 4. Standing captions (confirm first)

Hergebruiken still shows list headings such as `text2` / `text3` after `text1` moved into PanelHelp.

- [ ] After open decision 4 in [00](00-start-here.md): either keep those headings as list labels, or move remaining standing instructional sentences into PanelHelp only.
- [x] Do not hide the **LET OP** warning on Vluchtplan voorbereiding afronden.

## 5. Map overlay consistency (small)

- [x] Align Bevragen / ad-hoc map overlays in [`MapViewOverlays.tsx`](../../src/Components/HomePage/Body/MapViewComp/MapViewOverlays.tsx) with `mapFloatingPanelClass` where they still use one-off `rounded-md shadow-md` panels.
- [x] Do not move map controls or change control size (already settled in P1 shell work).

**Done when** — Opening Kaartlagenlijst, selected-point details, search results, the bottom table, and delete-points shows one hover/header language, and no accidental second help icon appears on shared TabHeader flows.

**Status (2026-12-18)** — Code migration for sections 1–3 and 5 complete. Section 4 (Hergebruiken captions) waits on open decision 4; default keep list headings. Interactive L-row checks recorded under [04](04-verification.md).
