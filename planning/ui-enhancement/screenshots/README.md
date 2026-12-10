# UI enhancement screenshots

Use these for **before / after** comparison when implementation steps are done.

## Folders

| Folder | Meaning |
|--------|---------|
| `before/` | Baseline captures taken before the UI refresh |
| `after/` | Captures after New-UI-Fixings (2026-12-09) |

## Before baselines (2026-03-09)

| File | Section | Notes |
|------|---------|-------|
| `00-user-provided-voorbereiding-logged-in.jpg` | Voorbereiding + map with data | From user (logged-in session with points/polygons) |
| `00-user-provided-keycloak-login.png` | Keycloak login | From user |
| `01-home-not-logged-in.png` | Not-logged-in modal | App chrome behind modal |
| `02-voorbereiding-shell.png` | Voorbereiding ribbon + map | Overlay hidden for chrome capture; session logged out |
| `03-nabewerking-ribbon.png` | Nabewerking ribbon | Page forced for baseline; tools visible |
| `04-tools-ribbon.png` | Tools ribbon | Same |
| `05-timeslider.png` | Timeslider range UI | Date range + slider chrome |
| `06-left-panel-flightplan.png` | Vluchtplan aanmaken selected | Ribbon selected state; panel mostly empty without full auth |
| `07-dashboard.png` | Dashboard / Finished flight plans | Admin shell |
| `08-dashboard-all-users.png` | Dashboard / All Users | Empty/401 state in this session |
| `09-keycloak-login.png` | Keycloak Sign in | Live `otggate.rws.nl` tst realm |

## After captures (New-UI-Fixings 05 — 2026-12-09)

| File | Section | Notes |
|------|---------|-------|
| `05-nabewerking-vluchten-zoeken.png` | Nabewerking + Vluchten zoeken | White panel, selected tool, action buttons, map space |
| `05-voorbereiding-ribbon.png` | Voorbereiding + Vluchtplan aanmaken | Ribbon groups + wizard form |
| `05-logout-modal.png` | Logout confirm modal | White panel + Annuleren / Uitloggen |

## How to capture more “after”

1. Re-open the same sections as `before/`
2. Prefer matching filenames when doing a full before/after set
3. Optionally keep step-specific extras as `after/step-02-page-tabs.png`, etc.

## Gaps / follow-up captures (optional)

When logged in with real data, consider adding:

- Left panel with a filled wizard (flight plan step 1)
- Modal / confirm dialog
- Filter panel open
- Map with attention points visible (also covered by `00-user-provided-…`)
