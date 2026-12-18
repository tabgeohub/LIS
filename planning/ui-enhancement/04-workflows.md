# P2 · Workflow consistency

[Plan](00-start-here.md) · [Workspace](03-workspace.md) · [Verification](05-verification.md)

Apply the shared changes to one flight-plan flow first. Review it with a populated plan and a failed save, then migrate the remaining screens in small groups. Keep the existing permission checks, validation rules, field formats and API payloads.

## 1. Establish shared interaction patterns

- [ ] Use existing styles in [index.css](../../src/index.css) and [Tailwind configuration](../../tailwind.config.js). Reuse the current primary, secondary, danger, surface, border and focus styles. Keep saturated blue for the primary action and selected controls. Keep map status colors independent of button colors.
- [ ] Start with [FormComponents](../../src/Components/Common/FormComponents/), [PanelActionButtons](../../src/Components/Common/PanelActionButtons.tsx) and [Wizard](../../src/Components/Common/Wizard/). Associate a persistent label with each field. Put units, required indicators and inline errors alongside the relevant input. On submit failure, focus and reveal the first invalid field without clearing valid values.
- [ ] Keep **Vorige** or **Annuleren** on the left and the primary **Volgende**, **Opslaan** or **Afronden** on the right. Use one primary action per step. During submission, show the operation in progress and prevent duplicate requests. Restore controls on error.
- [ ] Align [Modal](../../src/Components/Common/Modal.tsx), [ConfirmModalChrome](../../src/Components/Common/ConfirmModalChrome.tsx) and map popups. Use a named heading, scrollable body and visible actions. Keep focus inside blocking dialogs, return it to the trigger and honor existing mandatory dialogs. Allow nonblocking map popups to coexist with map interaction.
- [ ] For destructive actions, name the affected plan, feature or count. Use explicit wording such as **Vluchtplan verwijderen**. Focus the safe option first. Keep irreversible actions separate from ordinary saves.
- [ ] Provide operation-specific loading, empty, filtered-empty, unavailable and permission states. Keep validation and actionable errors visible after a toast closes. Preserve filters and edits on a transient failure.

**Pilot check** — Create a draft plan in a test environment, move forward and back, submit invalid input, simulate a failed save and retry. Confirm the values, map selection, focus, submitted payload and final saved record. A double click must create only one record.

## 2. Apply by workflow

| Area and entry point | Implementation checklist | Acceptance walkthrough |
| --- | --- | --- |
| [Voorbereiding](../../src/Components/Voorbereiding/) | Apply the pilot to create, reuse, add points, prepare, view and remove. Keep plan number, current step, selected count and relevant status visible. | Reuse a plan, add a point, review the resulting list, then cancel a removal. The original plan remains intact. |
| [DrawingTool](../../src/Components/Voorbereiding/DrawingTool/) and [EditGeometry](../../src/Components/HomePageTools/EditGeometry/) | Identify the active tool, explain the next map interaction and separate clear, cancel and confirm. Keep sketch controls clear of zoom and popups. | Draw, edit, cancel and reopen. Confirm temporary graphics and handlers are removed and the previously saved geometry remains. |
| [Nabewerking](../../src/Components/Nabewerking/VluchtenZoeken/) | Align flight results, selected-plan details, observations, coordinates and photo controls. Preserve search criteria, list position and selected row when returning from details. | Filter flights, select a result, open a photo, navigate back and edit an observation. Verify the expected point highlights on the map. |
| [Tools](../../src/Components/HomePageTools/) | Reuse wizard actions for export and upload. Explain accepted input, validation failures, progress and completion. Label unavailable commands clearly. | Try an invalid file, correct it and run a permitted test export. Check that a failed operation never shows success. |
| [Timeslider](../../src/Components/HomePage/Head/timeslider/) and [image details](../../src/Components/TimesliderItemDetailPage/) | Label start and end dates and each thumb. Give keyboard users the selected dates. Keep the date picker visible above the ribbon and loading feedback adjacent to the range. | Change both boundaries, test a period without results, open details and leave Timeslider. Confirm temporary highlights and filters clear according to the original workflow. |
| [Layers](../../src/Components/HomePage/Body/Left/Common/KaartLegend/) and [results table](../../src/Components/HomePage/Body/Bottom/) | Align layer hierarchy, visibility controls and selection. Keep row actions and active filters visible. Distinguish a hidden layer from a failed one. | Toggle a parent and child, switch background, select a table row and reopen the drawer. Check visibility and map selection against the controls. |

For map symbols, compare ordinary, selected, hovered, buffered and reported points on Topo Vector, Luchtfoto and Open Topo. Retain [presentation defaults](../../src/helpers/ArcGISHelpers/presentationSymbology.ts) where readable. Ensure labels or shapes distinguish meaningful states if colors are hard to separate.

## 3. Login and account controls

- [ ] Keep the current [login card](../../src/Components/HomePage/Body/Common/LoginBannerCard.tsx). Check the emblem at 100% and 200% zoom. Use an approved higher-resolution original if available. Reduce backdrop blur if it obscures context or adds visible lag. Keep the sign-in action dominant.
- [ ] Reuse [01's session states](01-session-and-basemap.md). While checking the session, avoid flashing the signed-out card. A user without a role needs access guidance and the existing logout option.
- [ ] Verify [account menu and logout](../../src/Components/HomePage/Head/Users/) focus, Escape, outside click, cancel and completion. Ensure a login redirect returns to the intended page. Treat the external Keycloak page as a separate system.

## 4. Dashboard and management tables

- [ ] Start with [dashboard styles](../../src/Components/DashboardPage/dashboardStyles.ts), [AllUsersTable](../../src/Components/DashboardPage/AllUsersTable/) and the flight migration list and detail views. Use compact rows, sticky headings within the scrolling table, clear column alignment and textual statuses. Keep long role names and addresses accessible.
- [ ] Make active sort and filter criteria explicit where supported. Retain the current page and query when returning from an edit. Keep horizontal overflow local to the table. Never display a request error as an empty dataset.
- [ ] Use consistent Dutch interface labels. Suggested replacements include **Gebruikersnaam**, **E-mailadres**, **Rollen**, **Actief**, **Acties**, **Bewerken** and **Wachtwoord opnieuw instellen**. Keep identifiers, role values and user-entered data unchanged.
- [ ] Distinguish **Geen gebruikers gevonden** after filtering from **Gebruikers konden niet worden geladen** on failure. Offer **Filters wissen** or **Opnieuw proberen** as appropriate.
- [ ] Check admin and ordinary roles separately. Verify edit, password reset and delete dialogs with test data. Review login, no-access, loading and failure states on direct routes including images, installations and device updates.

**Done when** — Each migrated workflow has a successful path and a recoverable failure recorded in [05](05-verification.md). There is no loss of data or focus caused by resizing, validation or transient errors.
