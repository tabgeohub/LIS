# 25 - Geometrie bewerken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Geometrie bewerken), and 6

## Goal

Keep distinct Lijn and Veelhoek choices and the selected geometry context, and bring leftover slate/gray chrome, footer order, and Dutch pending copy onto the drawing-pattern rules.

## Current gaps

- Header search uses `border-slate-200` and `rounded-md border-slate-300`.
- Forms and lists use `rounded-lg`, `bg-slate-50`, `text-gray-400`, and `border-gray-100`.
- Edit footer places **Annuleren** first on the left. Remaining actions group on the right; **Vorige** stays left when present. Cancel is a secondary/quiet action, so it belongs with the right-hand group unless the current step treats it as back.
- Pending save copy is **Updaten...**.
- List already keeps Lijn/Veelhoek, selected context, 16 px names, `inputClass`, and 16 px fields.

## Source files

- [src/Components/HomePageTools/EditGeometry/Header.tsx](../../src/Components/HomePageTools/EditGeometry/Header.tsx)
- [src/Components/HomePageTools/EditGeometry/SingleGeometry.tsx](../../src/Components/HomePageTools/EditGeometry/SingleGeometry.tsx)
- [src/Components/HomePageTools/EditGeometry/EditForm/EditFormFooter.tsx](../../src/Components/HomePageTools/EditGeometry/EditForm/EditFormFooter.tsx)
- [src/Components/HomePageTools/EditGeometry/EditForm/EditFormScreens.tsx](../../src/Components/HomePageTools/EditGeometry/EditForm/EditFormScreens.tsx)
- [src/Components/HomePageTools/EditGeometry](../../src/Components/HomePageTools/EditGeometry)

## Required changes

- [ ] Restyle search to 8 px radius and token borders.
- [ ] Use `rounded-card`, shell borders, and token muted text on list and form cards.
- [ ] Keep Lijn/Veelhoek distinct. Keep map feedback aligned with the drawing patterns.
- [ ] Group **Annuleren** with the right-hand actions and keep **Opslaan** primary. If a back step exists, keep **Vorige** on the left.
- [ ] Change **Updaten...** to **Bijwerken...** or the existing Dutch pending wording.
- [ ] Use Dutch longitude/latitude labels if those fields are visible.

## Out of scope

- Changing geometry edit APIs
- Changing which geometries can be edited

## Verification

- Open Geometrie bewerken. Filter, select a line and a polygon, edit, cancel, and save. Check loading and validation.
- Follow [UI-rules.md](../UI-rules.md) section 6.
