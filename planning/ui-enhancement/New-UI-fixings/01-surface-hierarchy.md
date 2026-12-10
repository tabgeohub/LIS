# 01 — Surface hierarchy (stop the gray blanket)

**Status:** complete  
**Priority:** High  
**Depends on:** tokens already in `tailwind.config.js` / `token-map.md`

## Goal

Use gray **only for chrome rails**. Main content and panel bodies should read as **white** again so the UI feels light like iOS, not muddy gray-on-gray.

## Problem

After the first theme pass, many backgrounds became `surface` / `surface-sunken` / gray utilities everywhere (header, ribbon boxes, left panel, bottom tabs). That makes the app feel heavier and less like iOS (white content on soft gray chrome).

## Target surface rules

| Region | Background | Token |
|--------|------------|-------|
| App / page behind map chrome | Soft gray OK | `surface` or `surface-sunken` |
| Top tab bar track | Soft gray | `surface` / `surface-sunken` |
| Ribbon **tool strip** | Prefer **white** | `bg-white` |
| Ribbon **group label strip** (optional) | Very light gray only if needed | `surface` sparingly |
| Left panel **body / content** | **White** | `bg-white` |
| Left panel **header / footer rails** | Soft gray | `surface` / `surface-sunken` |
| Bottom left tabs bar | Soft gray | `surface-sunken` |
| Modals / popups / map cards | **White** | `bg-white` |
| Dashboard main cards | **White** on sunken page | white on `surface-sunken` |

**Rule of thumb:** if the user reads or fills in content there → white. If it’s a rail/chrome strip → gray.

## Likely files to touch

- `src/Components/HomePage/Head/Common/Pages.tsx`
- `src/Components/HomePage/Head/HeaderButtons/index.tsx`
- `src/Components/HomePage/Head/Common/CommonTabBtn.tsx`
- `src/Components/HomePage/Head/Common/FilterTabs.tsx` (if group chrome)
- `src/Components/HomePage/Body/Left/Common/Layout/index.tsx`
- Bottom tab chrome under `Body/Left/Common/`
- `src/Components/Common/Modal.tsx` / confirm chrome
- Grep: `bg-surface`, `bg-surface-sunken`, `bg-gray-`

## Implementation checklist

- [x] Grep `bg-surface` / `bg-surface-sunken` / heavy `bg-gray-*` in Home shell + Common
- [x] Set panel body + ribbon button area to white
- [x] Keep header track / bottom rail / page gutters as soft gray
- [x] Ensure borders still separate white sections (use `border-border`, not more gray fill)
- [x] Spot-check Voorbereiding + Nabewerking + open left panel
- [x] Spot-check dashboard cards still white on gray page

## Acceptance criteria

- [x] Left panel content area is clearly white
- [x] Ribbon tool area is not a gray slab
- [x] Gray appears mainly as rails/header/footer
- [x] App feels lighter; hierarchy is obvious
- [x] No workflow/layout IA changes

## Do not

- Delete surface tokens — keep them for rails
- Make the entire app pure white (rails need contrast)
- Reintroduce old random gray-200/300 without tokens
