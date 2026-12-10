# 03 — Stronger iOS visual language

**Status:** complete  
**Priority:** High  
**Best after:** [01-surface-hierarchy.md](./01-surface-hierarchy.md), [02-spacing-breathing-room.md](./02-spacing-breathing-room.md)

## Goal

Make the themed UI **read as LIS Mobile** at a glance: filled primary actions, soft selected fills, clear secondary outlines — not only thin gray boxes with blue icons.

## Problem

After pass 1, structure was familiar but the iOS signal was weak:
- Many actions still look like light outline / text links
- Selected ribbon state exists but isn’t strong enough
- Primary blue `#1F73D9` isn’t carrying enough of the chrome

## Target patterns (from iOS)

| Pattern | Web treatment |
|---------|----------------|
| Primary CTA | `.primary-button` — filled `#1F73D9`, white text |
| Secondary | `.secondary-button` — outline / soft; hover can fill primary |
| Selected ribbon/tool | border `primary` + bg `primary-muted` (`#E8F1FB`) |
| Selected list/tab | same soft fill + primary text/icon |
| Active page tab | clear primary underline or chip (already partly done — strengthen if faint) |
| Destructive | `.danger-button` / danger token sparingly |
| Icons | tint `primary` on light/white surfaces |

## Likely files to touch

- `CommonTabBtn.tsx` (selected/hover)
- `Pages.tsx` (active tab strength)
- Panel action rows that still look like text links → secondary/primary buttons
- Map popup action links (optional light polish — don’t break Esri popup HTML if fragile)
- Ensure shared classes in `src/index.css` are what feature screens actually use

## Implementation checklist

- [x] Strengthen ribbon selected = primary border + `primary-muted` fill
- [x] Ensure primary workflows use filled primary for the main action where appropriate
- [x] Convert leftover “blue text link button” clusters in panels to secondary-button rows
- [x] Active tab contrast clearly stronger than inactive
- [x] Grep leftover `#0070BC` / old blue-50 that fights the new primary
- [x] Compare side-by-side with iOS screenshots / mental model of ActionButton

## Acceptance criteria

- [x] Selected tool is obvious from across the room
- [x] Primary actions look like iOS filled buttons
- [x] Secondary actions look like iOS outline/soft buttons
- [x] Still clearly a desktop ribbon app (not a mobile clone)

## Do not

- Color every control primary blue (accent overload)
- Add glow/glass/purple trends
- Change labels or click order
