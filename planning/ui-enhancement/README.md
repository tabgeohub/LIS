# LIS UI enhancement — implementation plans

## Goal

Bring the LIS **website look and feel in line with LIS-iOS**, so the product feels like one family — while keeping the **existing desktop workflows** easy for operators who already know the site.

**Rule:** iOS theme = source of truth for colors, typography hierarchy, buttons, inputs, popups, and motion.  
**Also:** same place, same names, same clicks on the website (keep ribbon IA).

## Product constraints

- Keep tab order: Voorbereiding → Nabewerking → Tools → Timeslider
- Keep ribbon tool groups, icons, Dutch labels, and click paths
- Keep map-first workflows and left-panel wizards
- **Primary blue = `#1F73D9`** (iOS `LISClassicColors.primaryBlue`)
- Seed tokens from iOS `Shared/Theme/*` (adapt density for desktop)
- Do **not** replace the ribbon with the iOS drawer shell
- Do **not** dark-mode-only redesign (iOS is Light-locked; web stays light-first)
- Keycloak login is **outside** the React app (separate step; theme it toward iOS login feel)

## Stack context

- Web: React 18 + TypeScript + Vite + Tailwind
- iOS reference: `C:\Users\abeda\OneDrive\Documents\TabGeoHub-GitHub\LIS-iOS` → `LIS Mobile/LIS Mobile/Shared/Theme/`
- Main product UI: `src/Components/HomePage`
- Shared primitives: `src/Components/Common`
- Auth login UI: external Keycloak (optional step 11)

## How to use these files

Implement **one step per chat** (or one step at a time). Each step file is self-contained:

1. Read `00-overview.md`
2. Read [findings-ios-alignment.md](./findings-ios-alignment.md)
3. Read the next pending step file
4. Implement only that step
5. Mark status in `00-overview.md` and `progress.md`
6. Stop and verify before the next step

## Step index

| # | File | Focus | Priority |
|---|------|--------|----------|
| 00 | [00-overview.md](./00-overview.md) | Master plan, decisions, status | — |
| 01 | [01-design-tokens.md](./01-design-tokens.md) | Port iOS theme → web tokens | Done |
| 02 | [02-page-tabs.md](./02-page-tabs.md) | Top page tabs | Done |
| 03 | [03-ribbon-toolbar.md](./03-ribbon-toolbar.md) | Ribbon / tool buttons | Done |
| 04 | [04-search-and-user.md](./04-search-and-user.md) | Search + user menu chrome | Done |
| 05 | [05-left-panel-chrome.md](./05-left-panel-chrome.md) | Left sidebar / wizard shell | Done |
| 06 | [06-shared-forms-and-buttons.md](./06-shared-forms-and-buttons.md) | Inputs + buttons like iOS | Done |
| 07 | [07-modals-and-wizards.md](./07-modals-and-wizards.md) | Popups + wizard chrome like iOS | Done |
| 08 | [08-map-chrome.md](./08-map-chrome.md) | Map-adjacent controls | Done |
| 09 | [09-feedback-and-motion.md](./09-feedback-and-motion.md) | States + iOS-like motion timing | Done |
| 10 | [10-dashboard-polish.md](./10-dashboard-polish.md) | Admin dashboard shell | Done |
| 11 | [11-keycloak-login.md](./11-keycloak-login.md) | Keycloak → iOS login feel | Optional / parallel |
| 12 | [12-verification-checklist.md](./12-verification-checklist.md) | Acceptance checks | Final |

## Supporting files

- [findings.md](./findings.md) — web architecture notes
- [findings-ios-alignment.md](./findings-ios-alignment.md) — iOS theme reference + decisions
- [token-map.md](./token-map.md) — web ↔ iOS token map
- [progress.md](./progress.md) — session log
- [screenshots/](./screenshots/) — before/after baselines
- [New-UI-fixings/](./New-UI-fixings/) — **post-pass fixes** (gray surfaces, spacing, stronger iOS look)
