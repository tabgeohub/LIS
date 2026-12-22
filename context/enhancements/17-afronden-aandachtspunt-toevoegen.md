# 17 - Voorbereiding afronden and Aandachtspunt toevoegen

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Voorbereiding afronden and Aandachtspunt toevoegen), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the shared name-and-date picker, the in-flow finalize warning, and selection-before-progress, and bring warning type, picker surface, and point-selection lists onto the rules.

## Current gaps

- `FlightPlanPicker` warning uses `text-xs leading-5 text-amber-900` on `bg-amber-50`. Warning text is 16 px on `#FFFBEB` / `#FDE68A` / `#78350F`.
- Picker shell uses `bg-surface` `#F5F5F5`. Workspace chrome uses `shell-ribbon` / white surfaces.
- AddPointsVluchtPlan filter label is hardcoded `Periodoe van-tot`.
- Later footers still encode `text-[12px]` on the wrapper. Buttons already use `text-sm`.
- Point selection reuses FeatureCard / Header / SelectButtons 14 px type.

## Source files

- [src/Components/Common/FlightPlanPicker.tsx](../../src/Components/Common/FlightPlanPicker.tsx)
- [src/Components/Voorbereiding/PrepareFlightPlan](../../src/Components/Voorbereiding/PrepareFlightPlan)
- [src/Components/Voorbereiding/AddPointsVluchtPlan/Common/Filter.tsx](../../src/Components/Voorbereiding/AddPointsVluchtPlan/Common/Filter.tsx)
- [src/Components/Voorbereiding/AddPointsVluchtPlan/Step2/Buttons.tsx](../../src/Components/Voorbereiding/AddPointsVluchtPlan/Step2/Buttons.tsx)
- [src/Components/Voorbereiding/AddPointsVluchtPlan/Step3/Buttons.tsx](../../src/Components/Voorbereiding/AddPointsVluchtPlan/Step3/Buttons.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx)

## Required changes

- [ ] Raise the finalize warning to `text-sm` and the warning-card tokens. Keep the warning inside the finalize flow.
- [ ] Use the workspace surface behind the simple picker. Keep name and date only.
- [ ] Correct the period label to **Periode van-tot**, or take it from content.json.
- [ ] Remove leftover `text-[12px]` footer wrappers.
- [ ] After shared list work, keep selection visible before **Volgende**.
- [ ] Keep confirmation on `ConfirmModalChrome` with `primary-button` / `secondary-button`.

## Out of scope

- Changing finalize or add-to-plan business rules

## Verification

- Finalize a plan with and without a selection. Add a point to a plan. Check warning, empty picker, and confirmation.
- Follow [UI-rules.md](../UI-rules.md) section 6.
