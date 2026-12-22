# 18 - Vluchtplaninformatie

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchtplaninformatie), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the plan list and details distinct, and bring list status, field labels, edit forms, and add-point follow-up onto the 16 px stacked-field rules. Duplicate and add-point steps that already match stay as they are.

## Current gaps

- Step 1 search uses `rounded-md border-slate-300`.
- Availability and duplicate hint use `text-xs`. The visible action label is **Duplicate**.
- Export control is `size-8` (32 px). Compact icon buttons are 36 px.
- Plan caption **Vluchtplan informatie** uses `text-xs`.
- Step 2 form forces field labels to `text-xs` and does not use grouped cards. The duplicate form already groups **Vluchtplan**, **Vluchtgegevens**, and **Aanvullende gegevens**.
- Label **Aanmaaldatum** is a typo for **Aanmaakdatum**.
- Points list search uses `rounded-md border-slate-300`. Geometry colors use `text-amber-600` / `text-green-600`.
- Edit-point helper uses `text-xs`. Fields are unstacked 36 px with labels beside the control. Footer uses `text-[12px]` and `mt-6`.
- Add-points tabs use `bg-gray-100 text-gray-600 rounded-md`.
- `content.common.update` is **Update**.
- AddPointStep already uses chrome cards, 40 px fields, 132 px pairs, and **Vorige** left. Duplicate form already matches.

## Source files

- [src/Components/Voorbereiding/ViewPlan/Steps/Step1/index.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step1/index.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/Step1/Buttons.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step1/Buttons.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/Step1/SinglePlan.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step1/SinglePlan.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/Step2/index.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step2/index.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/Step2/Form.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step2/Form.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/Step2/PointsList.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/Step2/PointsList.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/index.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/index.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/Form.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/Form.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/Buttons/index.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/EditPoint/Buttons/index.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/AddPointsFromPlan/Tabs.tsx](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointsFromPlan/Tabs.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/DuplicateFlightPlan](../../src/Components/Voorbereiding/ViewPlan/Steps/DuplicateFlightPlan)
- [src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep)
- [src/constants/content.json](../../src/constants/content.json)

## Required changes

- [ ] Restyle list search fields to 8 px radius and token borders.
- [ ] Raise status, duplicate hint, plan caption, and edit helper to `text-sm`.
- [ ] Change the visible **Duplicate** action to the Dutch title from content, for example **Dupliceren**. Keep the existing action order.
- [ ] Make the export icon control 36 px with a Dutch name and focus ring.
- [ ] Raise step 2 field labels to 16 px and stack them above full-width fields. Group editable fields the way the duplicate form already does. Keep view-only values readable.
- [ ] Correct **Aanmaaldatum** to **Aanmaakdatum**.
- [ ] Use consistent geometry icons/colors for point, line, and polygon.
- [ ] Stack edit-point fields at 40 px where this workflow uses spacious forms. Put actions in the shared footer with **Vorige** left.
- [ ] Restyle add-points tabs with token surfaces and 8 px radius.
- [ ] Change **Update** to **Bijwerken**.
- [ ] Leave duplicate and AddPointStep structure in place unless a shared token change requires a small follow-up.

## Out of scope

- Changing which plans can be duplicated or opened
- Rebuilding AddPointStep

## Verification

- Open Vluchtplaninformatie. Select a plan, edit details, export, duplicate when allowed, add a point, and edit a point. Check disabled duplicate, view-only fields, and confirmation.
- Keep the map prominent when compact tables open.
- Follow [UI-rules.md](../UI-rules.md) section 6.
