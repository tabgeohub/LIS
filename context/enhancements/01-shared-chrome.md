# 1 - Shared chrome

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, and 6

Several section plans reuse the same leftover primitives. Fix these once so Resultaten, flight-plan lists, wizards, and map popups inherit the rules.

## Goal

Bring shared list, card, search, popup, and copy primitives onto the LIS tokens, 16 px type, 10 px cards, 8 px controls, and Dutch wording.

## Current gaps

- `.flight-plan-card` uses `rounded-lg`, `border-slate-200`, hover `border-blue-300 bg-blue-50/40`, and selected `bg-blue-50`. Rules ask for a 10 px card, shell/token borders, selected fill `shell-selected` `#EFF6FF`, and selected border `#1F73D9`.
- `FeatureCard` puts activity, organization, date, and note in `text-xs` (14 px). Functional metadata is 16 px. Checkboxes use `accent-primary` instead of `checkboxClass`.
- Flight-plan list filters in `Header.tsx` and bulk select in `SelectButtons.tsx` use 14 px type and 32 px targets.
- `ScrollButtonsLayout` search uses `rounded-md border-slate-300`. The filter button has a Dutch name and no `focus-visible` ring.
- `DefaultPointItem` uses 14 px details, a 12 px checkbox, `bg-gray-200 shadow-sm`, and a clickable `div`.
- `FlightPlanPicker` finalize warning uses `text-xs` on `bg-amber-50`. Warning copy is 16 px on the warning card `#FFFBEB` / `#FDE68A` / `#78350F`.
- Feature-layer popup labels and values use `text-xs`. Ordinary popup text is 16 px.
- Map warning banner uses `text-[12px]`.
- `content.json` still exposes English workflow strings: `"update": "Update"`, `"long": "Longitude"`, `"lat": "Latitude"`.
- `FilterPanelChrome` cards use `rounded-lg` (8 px). New cards use `rounded-card` (10 px). Padding at 16 px is already correct.
- Wizard footer helpers still encode `text-[12px]`. Shared `primary-button` / `secondary-button` already set `text-sm`; keep button labels at 16 px after removing the wrapper size.

## Source files

- [src/index.css](../../src/index.css) — `.flight-plan-card`, `.point-menu-item`, `.inputClass`, `.checkboxClass`, button primitives
- [src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/FeatureCard.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/Header.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/Header.tsx)
- [src/Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx](../../src/Components/Voorbereiding/FlightPlan/Common/SelectButtons.tsx)
- [src/Components/Common/ScrollButtonsLayout.tsx](../../src/Components/Common/ScrollButtonsLayout.tsx)
- [src/Components/Common/PointItem/DefaultPointItem.tsx](../../src/Components/Common/PointItem/DefaultPointItem.tsx)
- [src/Components/Common/FlightPlanPicker.tsx](../../src/Components/Common/FlightPlanPicker.tsx)
- [src/Components/Common/FilterPanelChrome.tsx](../../src/Components/Common/FilterPanelChrome.tsx)
- [src/Components/Common/Wizard/wizardButtonBarClass.ts](../../src/Components/Common/Wizard/wizardButtonBarClass.ts)
- [src/Components/HomePage/Body/Common/FeatureLayerPopup/index.tsx](../../src/Components/HomePage/Body/Common/FeatureLayerPopup/index.tsx)
- [src/Components/HomePage/Body/MapViewComp/MapTopMessageBanner.tsx](../../src/Components/HomePage/Body/MapViewComp/MapTopMessageBanner.tsx)
- [src/constants/content.json](../../src/constants/content.json)
- [src/Components/Common/flightPlanSummaryChrome.ts](../../src/Components/Common/flightPlanSummaryChrome.ts)

## Required changes

- [ ] Restyle `.flight-plan-card` to `rounded-card`, token borders, `hover:bg-shell-hover`, selected `bg-shell-selected` and `border-primary`. Keep the existing focus-within outline.
- [ ] Raise FeatureCard metadata, Header filters, and SelectButtons labels/counts to `text-sm`. Use `checkboxClass` and at least 36 px targets, 40 px where the workflow already uses spacious rows.
- [ ] Restyle `ScrollButtonsLayout` search to 8 px radius and shell/token borders. Add a visible focus ring on the map/date filter control.
- [ ] Restyle `DefaultPointItem` to 16 px details, 16 px `checkboxClass`, token surfaces, a light border, and a real button or labelled row control with focus.
- [ ] Raise the FlightPlanPicker warning to `text-sm` and the warning-card tokens.
- [ ] Raise feature-layer popup labels/values and the map banner to `text-sm`. Keep the banner warning colors paired with text.
- [ ] Replace English workflow strings with Dutch from the owning flow: Update → Bijwerken, Longitude → Lengtegraad, Latitude → Breedtegraad, unless a later content review chooses other established Dutch labels.
- [ ] Change new filter cards to `rounded-card`.
- [ ] Remove `text-[12px]` from wizard footer wrappers so inherited size stays 16 px.
- [ ] Update existing chrome tests that lock 14 px or 8 px card radius, including `flightPlanSummaryChrome.test.ts` only if that chrome changes.

## Out of scope

- Changing flight-plan selection behavior, copy, or step order
- Restyling ArcGIS widgets beyond the existing LIS overrides
- Admin dashboard family, which keeps its own inventory rules

## Verification

- Open a flight-plan picker and a feature selection list at 100% and enlarged LIS scale. Confirm 16 px metadata and selected card fill.
- Tab through search, filter, checkboxes, and point rows. Confirm visible focus and Dutch names.
- Open a feature-layer popup and trigger a map warning. Confirm 16 px text.
- Follow [UI-rules.md](../UI-rules.md) section 6.
