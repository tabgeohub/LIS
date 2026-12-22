# 16 - Vluchtplan hergebruiken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchtplan hergebruiken), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the full shared plan summary cards and the copy action, and bring search, fields, validation, and selection metadata onto the shared rules.

## Current gaps

- Step 1 shell uses `bg-slate-50`. Search uses `rounded-md border-slate-300 text-slate-500`.
- Step 2 standard fields are not stacked.
- Vluchtnummer validation uses `text-red-500 text-xs`.
- Full feature cards still leak 14 px metadata. Name-only picker rows are already 16 px.

## Source files

- [src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step1/index.tsx](../../src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step1/index.tsx)
- [src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/FormInputs.tsx](../../src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/FormInputs.tsx)
- [src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/Vluchtnummer.tsx](../../src/Components/Voorbereiding/ReuseFlightPlan/Steps/Step2/Vluchtnummer.tsx)
- [src/Components/Common/flightPlanSummaryChrome.ts](../../src/Components/Common/flightPlanSummaryChrome.ts)
- [src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx)

## Required changes

- [ ] Use shell/token surfaces and an 8 px search field. Keep date and optional description readable on the summary cards.
- [ ] Stack 16 px labels on step 2 fields.
- [ ] Raise validation to `text-sm` and danger tokens.
- [ ] After shared FeatureCard work, keep point/geometry selection on 16 px metadata.
- [ ] Keep **Kopieer vluchtplan** as the primary action and **Vorige** left on step 2.

## Out of scope

- Changing which plan data is copied

## Verification

- Open Vluchtplan hergebruiken. Select a plan, copy, and review points/geometries. Check empty search and validation.
- Follow [UI-rules.md](../UI-rules.md) section 6.
