# 14 - Vluchten-template

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchten-template), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the restyled name step, and bring template item selection onto the same 16 px list, filter, and footer pattern.

## Current gaps

- Step 1 already uses a bordered name card, 40 px tile, stacked 16 px label, 40 px `inputClass`, anchored **Volgende**, pending disable, and 16 px inline error. The icon tile uses `bg-blue-50` instead of `primary-muted`.
- Steps 2–3 reuse `FeatureCard`, `Header`, and `SelectButtons`, which still use 14 px metadata, 14 px filters, and 32 px bulk-select targets.

## Source files

- [src/Components/Voorbereiding/TemplateFlight/templateFlightStep1Chrome.ts](../../src/Components/Voorbereiding/TemplateFlight/templateFlightStep1Chrome.ts)
- [src/Components/Voorbereiding/TemplateFlight/Steps/Step1/index.tsx](../../src/Components/Voorbereiding/TemplateFlight/Steps/Step1/index.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/Header.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/Header.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx)

## Required changes

- [ ] Leave step 1 structure in place. Switch the icon tile fill to `primary-muted` if that chrome is touched.
- [ ] After shared FeatureCard / Header / SelectButtons work, confirm template item selection uses 16 px titles, metadata, filters, and counts, with filtering and bulk selection above the list.
- [ ] Keep **Vorige** left on later steps.

## Out of scope

- Changing template save behavior
- Redesigning step 1

## Verification

- Create a flights template through name and item selection. Check pending **Volgende**, empty selection, and long names.
- Follow [UI-rules.md](../UI-rules.md) section 6.
