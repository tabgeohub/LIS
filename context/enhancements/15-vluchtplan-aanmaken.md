# 15 - Vluchtplan aanmaken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchtplan aanmaken), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the existing template, attention-point, and CSV/Excel entry choices, and bring step 1 fields, choice cards, import status, and selection lists onto the shared form and list rules.

## Current gaps

- Step 1 standard fields are not stacked; labels sit beside the control.
- Vluchtnummer validation uses `text-red-500 text-xs`.
- Step 1 buttons wrapper uses `text-[12px] mt-6` and is not a white bordered footer.
- Entry cards use `rounded-lg`. Descriptions use `text-xs text-slate-600`.
- Import status uses `text-xs text-slate-600`. Import icon uses `bg-green-50 text-green-700`.
- Template search uses `rounded-md border-slate-300`.
- Selection steps reuse FeatureCard / Header / SelectButtons 14 px type.

## Source files

- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/index.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/index.tsx)
- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/Vluchtnummer.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/Vluchtnummer.tsx)
- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/Buttons.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/Buttons.tsx)
- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/FlightPlanChoice.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/FlightPlanChoice.tsx)
- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/ImportVluchtPlan.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/ImportVluchtPlan.tsx)
- [src/Components/Voorbereiding/FlightPlan/Steps/Step1/TemplateFlights/Fase2.tsx](../../src/Components/Voorbereiding/FlightPlan/Steps/Step1/TemplateFlights/Fase2.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx)

## Required changes

- [ ] Stack 16 px labels above full-width step 1 fields. Use spacious 40 px fields where this workflow already uses wider targets.
- [ ] Raise validation, choice descriptions, and import status to `text-sm`. Use danger tokens for validation.
- [ ] Use `rounded-card` on entry cards. Keep the three entry choices as related options.
- [ ] Put step 1 actions in the shared footer pattern with 8 px gap and about 12 px padding.
- [ ] Restyle template search to 8 px radius and token borders.
- [ ] After shared list work, keep filtering and bulk selection above the point/geometry list, with navigation in the footer.

## Out of scope

- Changing CSV/Excel import parsing
- Changing which entry choices exist

## Verification

- Start Vluchtplan aanmaken from Voorbereiding. Exercise template, points, and import entry. Check validation, empty import, and selection.
- Check Voorbereiding at 1366 px Chrome, 125% zoom, LIS scale 100%.
- Follow [UI-rules.md](../UI-rules.md) section 6.
