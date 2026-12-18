# P1 · Workflow actions

[Plan](00-start-here.md) · [Lists and headers](02-lists-and-headers.md) · [Verification](04-verification.md)

**Goal** — Replace flat `gray-button` clusters with a clear action hierarchy: one primary, quiet cancel/back, named danger for irreversible work.

## Shared rules

- Left: **Vorige** / **Annuleren** as `quiet-button` or `secondary-button`.
- Right: one primary **Volgende** / **Opslaan** / **Afronden** / **Toevoegen**.
- Destructive: `danger-button` or `panel-action--danger`, with the affected entity named in the label or confirm copy.
- During submit: disable or show progress; restore controls on error; do not clear valid fields.
- Prefer [`PanelActionButtons`](../../src/Components/Common/PanelActionButtons.tsx) for stacked panel actions and existing wizard/button bars for step footers.
- Keep validation rules, Formik shapes, and API payloads unchanged.

## 1. Pilot one flow first

- [x] Pilot on **selected-point edit** and **selected-point add-to-plan**:
  - [`EditPointDetails/Steps/Step1Buttons.tsx`](../../src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1Buttons.tsx)
  - [`AddToPlan/StepYes.tsx`](../../src/Components/Voorbereiding/SelectedPoint/AddToPlan/StepYes.tsx)
  - [`AddToPlan/Step1.tsx`](../../src/Components/Voorbereiding/SelectedPoint/AddToPlan/Step1.tsx) / step button bars
- [x] Confirm hierarchy in the browser: Cancel looks quieter than Next/Save; danger stays red and separate.
- [x] Record the pilot under [04](04-verification.md) before migrating the rest.

**Pilot check** — Open a selected point, edit attributes, open add-to-plan, go forward and cancel. Focus, selection, and payloads stay the same.

## 2. Voorbereiding footers

| Screen | File hints | Change |
| --- | --- | --- |
| Delete selected point | [`SelectedPoint/DeletePoint`](../../src/Components/Voorbereiding/SelectedPoint/DeletePoint/index.tsx) | Quiet cancel + danger confirm wording |
| ViewPlan add-point | [`ViewPlan/Steps/AddPointStep/Steps/Step1`](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep/Steps/Step1/index.tsx), [`Step2`](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep/Steps/Step2/index.tsx) | Replace four equal gray buttons; keep map-click affordance |
| ViewPlan edit/remove point | [`ViewPlan/Steps/EditPoint/Buttons`](../../src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/Buttons/) | Primary / quiet / danger split |
| Enriched add-point search widget chrome | [`EnrichedAddPoint/Common/SearchWidget.tsx`](../../src/Components/Voorbereiding/EnrichedAddPoint/Common/SearchWidget.tsx) | Align control weight with the step footer language |

- [x] Migrate the table above without changing wizard step order or store keys.
- [x] Leave Aanmaken aandachtspunt body instruction paragraphs in place.

## 3. Tools footers and confirms

| Screen | File hints | Change |
| --- | --- | --- |
| EditGeometry form | [`EditFormFooter.tsx`](../../src/Components/HomePageTools/EditGeometry/EditForm/EditFormFooter.tsx), [`EditFormScreens.tsx`](../../src/Components/HomePageTools/EditGeometry/EditForm/EditFormScreens.tsx) | One primary; quiet cancel/back |
| Emailijst | [`AddEmail`](../../src/Components/HomePageTools/Emailijst/AddEmail/index.tsx), [`EditEmail`](../../src/Components/HomePageTools/Emailijst/EditEmail/index.tsx), [`DeleteEmail`](../../src/Components/HomePageTools/Emailijst/DeleteEmail/index.tsx) | Primary save; danger delete confirm |
| Delete points nested flows | [`AandachtspuntenVerwijderen/Actions/DeletePoint`](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/DeletePoint/index.tsx), add-to-plan success buttons | Match selected-point hierarchy |
| In-workflow filter | [`PointGeometryFilterPanel.tsx`](../../src/Components/HomePage/Body/Left/Common/PointGeometryFilterPanel.tsx) | Align with main FiltersSection: primary **Filteren**, quiet **Annuleren** |

- [x] Keep list-row EditGeometry actions as the already lightened link style unless the open decision chooses chips everywhere.

## 4. Nabewerking and search

| Screen | File hints | Change |
| --- | --- | --- |
| Search add-to-plan | [`SearchedResultsTab/Functions/AddPoint/Step1`](../../src/Components/HomePage/Body/Left/Common/SearchedResultsTab/Functions/AddPoint/Step1/index.tsx) | Quiet cancel + primary add |
| Export route | [`VliegrouteExporteren`](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren/index.tsx) | Primary export; quiet cancel |
| Photo / observation chrome | [`FotoPanelChrome.tsx`](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/FotoPanelChrome.tsx), create/delete observation buttons | Reduce equal gray weight |
| Observation edit / coordinates | Nabewerking `EditPointDetails` form and coordinate buttons | Match Voorbereiding edit hierarchy |
| Create report phases | [`CreateReport/Steps/Step3/components`](../../src/Components/Nabewerking/CreateReport/Steps/Step3/components/) | Loading/success actions use shared button classes |

- [x] Preserve search criteria, selected row, and return navigation when restyling only.

## 5. Shared modal alignment

- [x] Prefer [`ConfirmModalChrome`](../../src/Components/Common/ConfirmModalChrome.tsx) for blocking confirms that still hand-roll gray pairs.
- [x] Keep focus trap, Escape, and return-focus behavior of existing modals.
- [x] Do not restyle Exporteer / Uploaden / Bevragen task dialogs into left-panel help patterns; they remain task dialogs.

**Done when** — Spot-check Voorbereiding, Tools, Nabewerking, and search add-to-plan: each open step shows one clear primary action, quieter cancel/back, and named danger where irreversible.

**Status (2026-12-18)** — Code migration complete: no `gray-button` remains under `src/Components` (token kept as CSS alias of `secondary-button`). Confirm modals already used primary/secondary/danger via `ConfirmModalChrome`. Interactive auth spot-check for footers is recorded under [04](04-verification.md).
