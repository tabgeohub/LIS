# 24 - Aandachtspunten verwijderen

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Aandachtspunten verwijderen), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep compact selectable rows, lightweight item actions, and a distinct bulk-delete action, and bring counts, menus, radios, and follow-up edit labels onto the rules.

## Current gaps

- Result count row uses `text-xs`. Counts are 16 px.
- **Selecteer geen** is `min-h-8` (32 px).
- Footer uses `text-[13px]`. Selected name uses `text-xs`.
- Row radio is `size-3.5` (14 px). Checkboxes/radios are 16 px.
- More-menu trigger is `size-8`. Menu uses `rounded-control`, `text-[13px]`, and `shadow-sm`. `.point-menu-item` is `min-h-9` (36 px). Action menus use 10 px radius, jubilation shadow, 16 px titles, and at least 44 px rows.
- Edit loading uses `bg-gray-100`, `text-blue-500`, and `text-gray-500`.
- Edit coordinate labels are **Longitude** / **Latitude**.
- Filter, empty, confirm, and follow-up layouts otherwise follow shared primitives.

## Source files

- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Header.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Header.tsx)
- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Buttons.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/Buttons.tsx)
- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/SinglePoint.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/SinglePoint.tsx)
- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/ActionButtons.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/Main/ActionButtons.tsx)
- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step1/Loading.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step1/Loading.tsx)
- [src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step2/Step2Sub2.tsx](../../src/Components/HomePageTools/AandachtspuntenVerwijderen/Actions/EditPointDetails/Steps/Step2/Step2Sub2.tsx)
- [src/index.css](../../src/index.css) — `.point-menu-item`

## Required changes

- [ ] Raise counts, footer text, and selected name to `text-sm`. Use `tabular-nums` on counts.
- [ ] Give **Selecteer geen** and row radios 16 px controls and comfortable labelled rows.
- [ ] Make row icon buttons 36 px. Restyle the more menu to 10 px radius, jubilation shadow, 16 px titles, and 44 px rows. Keep original Dutch titles.
- [ ] If `.point-menu-item` is shared, raise that row chrome in the same change and recheck other menus that use it.
- [ ] Use token loading colors and Dutch coordinate labels on edit follow-up.
- [ ] Keep bulk delete distinct. Show the affected items in the confirmation.

## Out of scope

- Changing delete APIs or filter logic

## Verification

- Open Tools → Aandachtspunten verwijderen. Filter, select none, open row menu, edit, view plans, add to plan, and confirm delete. Check empty and loading.
- Open the row menu in a 280 px panel and reach the last item.
- Follow [UI-rules.md](../UI-rules.md) section 6.
