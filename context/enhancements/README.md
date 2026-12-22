# UI enhancement plans

Each file in this folder covers one LIS section that still needs work against [UI-rules.md](../UI-rules.md). Use the matching file before planning or changing that screen. Apply the shared design rules, keep existing Dutch titles and action order unless the task changes them, and run the verification checklist in `UI-rules.md` section 6.

When a change intentionally updates a design rule, update `UI-rules.md` in the same change.

## How to use a section file

1. Read [UI-rules.md](../UI-rules.md) for tokens, shared components, and the inventory entry.
2. Read the section file for gaps, source files, and required changes.
3. If the section file points at [1 - Shared chrome](01-shared-chrome.md), do that shared work first or in the same change.
4. Keep behavior, data, and workflow steps intact unless the task says otherwise.
5. Verify in the browser through the normal entry point.

## Numbered files

1 - [Shared chrome](01-shared-chrome.md)  
2 - [Resultaten](02-resultaten.md)  
3 - [Tekengereedschap](03-tekengereedschap.md)  
4 - [Uploaden](04-uploaden.md)  
5 - [Toevoegen kaartlagen](05-toevoegen-kaartlagen.md)  
6 - [Bevragen](06-bevragen.md)  
7 - [`/installations`](07-installations.md)  
8 - [`/devices-updates`](08-devices-updates.md)  
9 - [`/dashboard/flight/:id`](09-dashboard-flight-detail.md)  
10 - [Kaartlagenlijst and Ondergrond](10-kaartlagenlijst-ondergrond.md)  
11 - [Bottom tables](11-bottom-tables.md)  
12 - [Zoekresultaten](12-zoekresultaten.md)  
13 - [Aandachtspunt aanmaken](13-aandachtspunt-aanmaken.md)  
14 - [Vluchten-template](14-vluchten-template.md)  
15 - [Vluchtplan aanmaken](15-vluchtplan-aanmaken.md)  
16 - [Vluchtplan hergebruiken](16-vluchtplan-hergebruiken.md)  
17 - [Voorbereiding afronden and Aandachtspunt toevoegen](17-afronden-aandachtspunt-toevoegen.md)  
18 - [Vluchtplaninformatie](18-vluchtplaninformatie.md)  
19 - [Map point selection and follow-up](19-map-point-selection.md)  
20 - [Vluchten zoeken](20-vluchten-zoeken.md)  
21 - [Vlucht bewerken and Vliegroute exporteren](21-vlucht-bewerken-export.md)  
22 - [Waarnemingsrapport aanmaken](22-waarnemingsrapport.md)  
23 - [Vluchtplanstatus aanpassen](23-vluchtplanstatus.md)  
24 - [Aandachtspunten verwijderen](24-aandachtspunten-verwijderen.md)  
25 - [Geometrie bewerken](25-geometrie-bewerken.md)  
26 - [`/dashboard`](26-dashboard.md)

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
