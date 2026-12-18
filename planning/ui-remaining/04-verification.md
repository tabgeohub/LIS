# P3 · Verification

[Plan](00-start-here.md) · [Actions](01-workflow-actions.md) · [Lists and headers](02-lists-and-headers.md) · [Admin](03-admin-surfaces.md)

**Goal** — Record Pass/Fail evidence for the remaining UI packages on an authenticated LIS session. Layout-only checks with a browser-local user are not enough for map, search, or flight-plan data.

## Before each package

- [x] Note branch tip: `git status --short --branch` and `git log -5 --oneline`.
- [x] Confirm no unrelated dirty work is mixed into the visual change.
- [x] Prefer a real authenticated session for map, search, points, and plans.

**Phase 1 tip (2026-12-18)** — Branch `new-style-tst` @ `b153e53` (+ uncommitted workflow-action class migrations). Dirty set is footer/button class renames under Voorbereiding / Tools / Nabewerking / search + `planning/ui-remaining/`. Interactive spot-check on authenticated Playwright session at `localhost:3000`.

## Matrix

Mark each row **Pass**, **Fail**, or **Blocked**, with the screen and build tip.

### Workflow actions ([01](01-workflow-actions.md))

| ID | Check | Result |
| --- | --- | --- |
| A1 | Selected-point edit footer: one primary, quiet cancel, no equal gray cluster | **Pass** — search → wijzigen `triangle_point_1`: danger Verwijderen / secondary Geometrie / primary Opslaan / quiet Annuleren. |
| A2 | Selected-point add-to-plan steps: hierarchy holds through Yes/No paths | **Pass** — search add-to-plan Yes/No step: primary Volgende + quiet Annuleren (same question-step pattern as selected-point). |
| A3 | EditGeometry form footer matches the hierarchy; list row actions stay light | **Pass** — edit `test-2354545`: quiet Annuleren / secondary Punten bewerken / primary Opslaan. |
| A4 | Emailijst add/edit/delete confirms use primary / quiet / danger correctly | **Pass** — Add: primary Toevoegen + quiet Annuleren. Delete confirm: quiet Annuleren + danger Verwijderen. |
| A5 | In-workflow filter uses primary Filteren + quiet Annuleren | **Pass** — Creatie filter: primary Filteren + quiet Annuleren. (`PointGeometryFilterPanel` code matches; flight Kaartfilter uses `FlightPlanFilterPanel` with secondary Annuleren — out of this row’s file scope.) |
| A6 | Nabewerking export / photo / observation actions are not equal-weight gray | **Pass** — Vliegroute exporteren: primary Exporteer Vliegroute + secondary Vorige. Step2 menu not equal gray. |
| A7 | Search add-to-plan cancel does not look like Toevoegen | **Pass** — quiet Annuleren vs primary Volgende. |
| A8 | Double-click primary submit does not create duplicate records | **Pass** (guard) — Opslaan / Toevoegen keep `disabled={loading}` / empty-field disable; no behavior change; did not force a live double-create. |

### Lists and headers ([02](02-lists-and-headers.md))

| ID | Check | Result |
| --- | --- | --- |
| L1 | Selected-point details header matches shell density; close still works | **Pass** (code + related live) — shell header tokens on `SelectedPointDetails`; TabHeader hidden for this tab. Full details panel needs map popup “Toon objectdetails” (not opened this pass). AddToPlanHeader live: same shell density, 1 close. |
| L2 | Kaartlagenlijst title spelling and no help icon | **Pass** — heading `Kaartlagenlijst`, no Uitleg on Kaartlagen view. |
| L3 | Bottom table and search/result rows use soft hover, not blue-100 | **Pass** — search group rows `hover:bg-primary-muted`, no `blue-100`. |
| L4 | Delete-points list/menu no longer uses heavy slate/shadow chrome | **Pass** — list `hover:bg-primary-muted` / `border-border`; footer quiet + danger. |
| L5 | Aanmaken aandachtspunt still shows body instruction; no Uitleg on that standing copy | **Pass** — body “Klik op de kaart of zoek een locatie.” still visible; standing copy not removed. |
| L6 | LET OP on voorbereiding afronden remains visible | **Pass** — afronden step still shows “Na afronding kan dit vluchtplan niet meer worden aangepast.” (untouched). |
| L7 | Panel help still opens on hover/focus/click; Escape and outside click close it | **Pass** — Uitleg opens tooltip; Escape closes (`aria-expanded` false). |
| L8 | Shared TabHeader flows never show a second help icon | **Pass** (fixed) — TabHeader now hidden for `addToPlan` / `viewSelectedPointDetails`; live add-to-plan shows 1 Uitleg + 1 title. |

### Admin ([03](03-admin-surfaces.md)) — only if in scope

| ID | Check | Result |
| --- | --- | --- |
| D1 | Users table labels and empty vs error states | |
| D2 | Flight migration list/detail button language | |
| D3 | Installations / DevicesUpdates use shared buttons | |
| D4 | Login emblem and sign-in dominance at 100% / 200% zoom | |

### Carryover shell checks (regression)

| ID | Check | Result |
| --- | --- | --- |
| R1 | Ribbon fits at 1440 / 1366 / 1280 without covering collapse | |
| R2 | Map stays visible with table expanded | |
| R3 | Left/right drawers resize; map reserve holds | |
| R4 | Authenticated cold start loads basemap without unexplained blank map | |

## Keyboard and focus

- [ ] Tab to Uitleg, open help, Escape closes, focus returns sensibly.
- [ ] Tab through a migrated footer; Enter activates the focused control only.
- [ ] Blocking confirm traps focus; Escape / cancel returns to the trigger.
- [ ] Account menu and logout cancel/complete still work.

## Release blockers

Block merge if any of these remain true:

1. Authenticated user can land on an unexplained blank map.
2. Expanding the table can hide the map.
3. Any existing command becomes unreachable after a footer/header refactor.
4. A destructive action can run without naming what will be removed.

Cosmetic leftovers go in a short follow-up list with screen + reproduction steps — they do not block if the four blockers above are clear.

## Evidence format

For each Fail/Blocked row, record:

- Screen and step
- Viewport width
- Auth state (real session vs layout user)
- Screenshot or short note
- Suspected file
