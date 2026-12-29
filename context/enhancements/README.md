# UI enhancement plans

Start with the [UI rules](../UI-rules.md) and the matching open plan. Keep the original workflow, Dutch titles and action order unless the task changes them. Update the rules when an intentional design decision changes. Verify through the normal entry point using [section 6](../UI-rules.md#6-before-delivering-a-ui-change).

## Open enhancements

The original numbers are stable. Some checklist items have been implemented. Check the current source before repeating any work.

| Plan | Remaining work or question |
| --- | --- |
| [01 · Shared chrome](01-shared-chrome.md) | Check the remaining 12 px [add-to-plan footer](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointToPlan/Buttons.tsx) that overrides the shared sizing. |
| [02 · Resultaten](02-resultaten.md) | Neither list caller passes the filtered-empty state to the shared frame. Verify both empty messages. |
| [04 · Uploaden](04-uploaden.md) | The file picker shows the file and validation errors. Loading, success and retry feedback still need verification in an upload flow. |
| [05 · Toevoegen kaartlagen](05-toevoegen-kaartlagen.md) | The search handler is empty. The result, empty, pending and error states cannot yet be exercised. |
| [21 · Vlucht bewerken and Vliegroute exporteren](21-vlucht-bewerken-export.md) | Verify feedback next to the action. Export failures currently use a toast. |
| [24 · Aandachtspunten verwijderen](24-aandachtspunten-verwijderen.md) | Confirm deletion scope. The action passes the selection while the dialog names only the first point. |

## Additional open plans

- [Geometry observation footer](../UI-Plan/04-geometry-observation-footer.md)
- [Voorbereiding ribbon titles](../UI-Plan/05-voorbereiding-ribbon-titles.md)

## Browser checks for implemented changes

The implemented changes passed automated tests. Checks in the signed-in application remain unverified. Use test fixtures for actions that change data.

| Screen | Check |
| --- | --- |
| 03 · Tekengereedschap | Open Tekengereedschap from the Creatie ribbon. Draw a line and a polygon. Check selected tiles, empty save, clear, cancel, validation, and pending save. Confirm 16 px titles in a 280–320 px panel and at enlarged LIS scale. |
| 06 · Bevragen | Open Bevragen from Tools. Confirm the title, unavailable message, and 16 px type in a 280–320 px panel. |
| 07 · Installations | Open `/installations` as a signed-in user and as admin if upload is admin-only. Check loading, empty installer, fetch error, upload busy, and delete confirmation. Verify keyboard focus, dialog dismissal and the non-admin view. |
| Observation photo viewer | Open photos from a point observation, a geometry observation, a map marker, **Waarnemingen bekijken** and the Timeslider panel. Check keyboard use and the enlarged LIS display setting. Press **Annuleren** unless the photo is test data. |
| Zoekresultaten | Search from the header. Check the overview, lists, plan details, add-to-plan and buffer, and both row menus in a 280 px panel. The flight-plan row menu shows **Verwijderen uit resultaten** disabled because no action is connected to it. |
| Verwijderen uit resultaten | Remove a point and a flight plan. Check the map, and that they return with a new search. |
| Points and geometries with results | Use test fixtures. In Aandachtspunten verwijderen, delete one point with results and one without. Confirm the message names the flight, the refused point stays in the list and the other disappears. Repeat with a geometry in Geometrie bewerken. |
| 08 · Device updates | Open `/devices-updates` unauthorized and as admin. Check loading, empty, error, pending, and busy row actions. |
| 09 · Dashboard flight detail | Open a finished flight from `/dashboard` through the normal **Finished flight plans** entry. Check loading, error, unauthorized, and a populated flight. Confirm dashboard navigation remains available. |
| 10 · Kaartlagenlijst and Ondergrond | Open Kaartlagenlijst. Expand groups, toggle visibility, switch Ondergrond and basemap. Use keyboard only for expand, checkbox, and radio. Confirm 16 px controls and Dutch names at enlarged LIS scale. |
| 11 · Bottom tables | Open Aandachtspunten, Geometrieën, and Vluchtplan tables from search or a workflow. Resize, collapse, sort, star, and open row menus. Confirm map highlight stays synced to table selection. |
| 13 · Aandachtspunt aanmaken | Open Aandachtspunt aanmaken from Creatie. Choose map and coordinates. Check missing location, near point, selected location, validation, and save. Confirm the pair stacks in a 280–320 px panel. |
| 14 · Vluchten-template | Create a flights template through name and item selection. Check pending **Volgende**, empty selection, and long names. |
| 15 · Vluchtplan aanmaken | Start Vluchtplan aanmaken from Voorbereiding. Exercise template, points, and import entry. Check validation, empty import, and selection. Check Voorbereiding at 1366 px Chrome, 125% zoom, LIS scale 100%. |
| 16 · Vluchtplan hergebruiken | Open Vluchtplan hergebruiken. Select a plan, copy, and review points/geometries. Check empty search and validation. |
| 17 · Voorbereiding afronden and Aandachtspunt toevoegen | Finalize a plan with and without a selection. Add a point to a plan. Check warning, empty picker, and confirmation. |
| 18 · Vluchtplaninformatie | Open Vluchtplaninformatie. Select a plan, edit details, export, duplicate when allowed, add a point, and edit a point. Check disabled duplicate, view-only fields, and confirmation. Keep the map prominent when compact tables open. |
| 19 · Map point selection and follow-up | Select a map point. Open details, edit, delete confirmation, view plans, and add to plan for Ja and Nee. Check success destination text. |
| 20 · Vluchten zoeken | Open Nabewerking → Vluchten zoeken. Check loading, empty, filtered empty, selected flight, and back. |
| 22 · Waarnemingsrapport aanmaken | Create a report through flight selection, inputs, loading, error, and success. Retry after a failure and confirm entered values remain. |
| 23 · Vluchtplanstatus aanpassen | Open Vluchtplanstatus aanpassen. Select a flight, change status, cancel, and confirm. Check empty list and disabled confirm. With a test flight, confirm it closes as **Afgesloten zonder inspectie**, leaves the prepared and default delete lists, and shows that label in search. |
| 25 · Geometrie bewerken | Open Geometrie bewerken. Filter, select a line and a polygon, edit, cancel, and save. Check loading and validation. |
| 26 · Dashboard | Open `/dashboard`. Visit All Users, Add User, All Roles, and Finished flight plans. Check empty, error, and form states. Confirm gray headers, 16 px body text, and 14 px uppercase table headers on the flight table. |

## Optional polish

These screens mostly follow the rules. Leave them until the files above are done, unless a task already touches them.

- Header, ribbon, search, account: 36 px search submit, no shadow on the 44 px rail
- Map chips: 18 px panel-toggle glyph
- Login overlay: single 35% overlay, `primary-button` sign-in
- Timeslider header: `LoadingBars` for the loading shell
- Vluchtplan verwijderen: inherits shared flight-plan card radius and selected fill
- Waarnemingen and photo chrome: 10 px photo cards
- E-maillijst: 10 px cards, `primary-muted` tiles
- Exporteer kaart: 10 px inner cards
- `/images`: rem-based 144 px tray at enlarged display scale
- Toasts: already match the toast spec
