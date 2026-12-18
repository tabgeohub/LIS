# Remaining UI work

[Actions](01-workflow-actions.md) · [Lists and headers](02-lists-and-headers.md) · [Admin surfaces](03-admin-surfaces.md) · [Verification](04-verification.md)

**Branch:** `new-style-tst`  
**Scope:** Visual and interaction consistency still owed after the ribbon, map chrome, side panels, TabHeader help icons, and lightened popup / geometry actions.

This backlog replaces the unfinished part of the earlier `planning/ui-enhancement` series (especially former **04 · Workflows** and **05 · Verification**). Do not reopen P0–P1 shell work unless a regression appears.

## Already done (do not redo)

| Area | Notes |
| --- | --- |
| Session / basemap shell | Login card, health overlays, basemap recovery patterns |
| Map and table sizing | Map stays visible above the table |
| Ribbon and overflow | Compact labels, **Meer**, fit without horizontal scroll at common widths |
| Map controls | 36 px chrome, basemap chip, fullscreen, zoom theming |
| Side panels | Resizable drawers, shell header, sunken footer, bottom tabs |
| Panel help icons | Standing help moved to header `Uitleg` where planned |
| Aanmaken aandachtspunt | Standing instruction kept in the body on purpose |
| Panel header height | Shared left-panel header reduced to 36 px |
| Map popup / selected-point / search row actions | Light `panel-action` chips |
| EditGeometry list row actions | Link-style actions |

## Delivery order

| Priority | Work package | Completion criterion |
| --- | --- | --- |
| P1 | [01 · Workflow actions](01-workflow-actions.md) | Wizard footers and confirms use one primary action, quiet cancel, and named danger where needed |
| P1 | [02 · Lists and headers](02-lists-and-headers.md) | Lists, tables, and ad-hoc headers use shell hover/header tokens instead of old blue/slate chrome |
| P2 | [03 · Admin surfaces](03-admin-surfaces.md) | Dashboard, Installations, and DevicesUpdates match viewer button and table language — only after you confirm this branch owns them |
| P3 | [04 · Verification](04-verification.md) | Authenticated walkthroughs and keyboard checks recorded for the migrated screens |

Deliver each package as a reviewable change. Prefer small groups of related screens over one giant footers PR.

## Global constraints

- Stay on `new-style-tst`. Do not merge `tst-main` into this work unless asked.
- Preserve permissions, tool IDs, handlers, submitted payloads, and deep links.
- Keep Dutch labels unless a screen already agreed a compact display string.
- Reuse existing classes in [`src/index.css`](../../src/index.css): `primary-button`, `secondary-button` / `gray-button`, `quiet-button`, `danger-button`, `panel-action`, `panel-action-link`.
- Prefer [`PanelActionButtons`](../../src/Components/Common/PanelActionButtons.tsx), [`ConfirmModalChrome`](../../src/Components/Common/ConfirmModalChrome.tsx), and [`leftPanelStyles`](../../src/Components/HomePage/Body/Left/Common/leftPanelStyles.ts) over one-off colors.
- Do not change ArcGIS identity, flight business rules, or introduce a new UI framework.
- Do not implement until the open decisions below are confirmed.

## Open decisions (confirm before coding)

1. **Geometry / row action density** — Match EditGeometry **links**, popup/search **chips**, or keep both patterns by context?
2. **Admin scope** — Include Dashboard / Installations / DevicesUpdates in this branch, or leave them for a later package?
3. **Verification timing** — Run authenticated checks after each package, or freeze visuals first and run [04](04-verification.md) as one pass?
4. **Hergebruiken captions** — Keep `text2` / `text3` as visible list headings, or move more copy into PanelHelp?

## Review focus

- Cancel must never look like the primary save/next action.
- Destructive wording must name the plan, point, email, or count.
- List hover and selection must stay readable on Topo Vector, Luchtfoto, and Open Topo map context beside the panel.
- Help icons must not reappear on Aanmaken aandachtspunt step 1 / coordinate step body copy.
- Closing a panel, Escape on help, and keyboard focus return must still work after footer refactors.
