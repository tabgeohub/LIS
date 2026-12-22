# 13 - Aandachtspunt aanmaken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (Aandachtspunt aanmaken), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md) for Dutch coordinate labels

## Goal

Keep map selection and manual entry as clear actions, and bring type, cards, fields, and the details footer onto the Creatie rules.

## Current gaps

- **Op de kaart** / **Coördinaten** tiles use `text-[13px]`, `rounded-lg`, `border-slate-200`, and `bg-blue-50`.
- Near-point warning and **Locatie gekozen** use `text-[13px]`. Coordinate summary uses `text-xs`. Coordinates and counts are 16 px with `tabular-nums`.
- Map instruction uses `text-[13px]`. Status uses `text-xs`.
- Coordinate step wraps fields in `text-[13px] text-slate-700` without stacked `labelClass`.
- Validation on omschrijving uses `text-red-500 text-xs`.
- Details fields in `AandachtspuntDetailsFields` are not stacked.
- Coordinate pair uses `minmax(min(100%,116px)`. The related ViewPlan add-point rule uses 132 px when paired. Stack the pair when fields cannot fit.
- Coordinate system and the active RD or WGS84 pair are not in one bordered card.
- Step 3 body `max-h-[97%] overflow-y-auto` includes the button bar.
- Step 3 adds a **Coördinaten** action beside Vorige / Opslaan / Annuleren. Keep original titles and order unless the task changes them.

## Source files

- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/index.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/index.tsx)
- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/MapLocation.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step1/MapLocation.tsx)
- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step2/CoordinatesInput.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step2/CoordinatesInput.tsx)
- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Omschrijving.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Omschrijving.tsx)
- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/index.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/index.tsx)
- [src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Buttons.tsx](../../src/Components/Voorbereiding/EnrichedAddPoint/Steps/Step3/Buttons.tsx)
- [src/Components/Common/AandachtspuntDetailsFields.tsx](../../src/Components/Common/AandachtspuntDetailsFields.tsx)
- [src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome.ts](../../src/Components/Voorbereiding/ViewPlan/Steps/AddPointStep/addPointStepChrome.ts) as the already-restyled add-point reference

## Required changes

- [ ] Raise tiles, instructions, status, warnings, and coordinate values to `text-sm`. Keep `tabular-nums` on coordinates.
- [ ] Use token borders and selected fills on the location tiles. Keep the blue icon and map instruction pattern.
- [ ] Put coordinate system and the active RD or WGS84 pair in one card with labelled numeric values. Stack the pair when needed. Prefer a 132 px pair minimum when fields sit side by side.
- [ ] Use stacked 16 px labels and `inputClass` on coordinate and detail fields.
- [ ] Raise validation to `text-sm` and danger tokens.
- [ ] Keep preview, details, and footer actions visible. Move the step 3 footer outside the scroll body.
- [ ] Keep **Vorige** left and remaining actions right. Preserve existing titles.

## Out of scope

- Changing the 50 m proximity rule
- Changing save APIs

## Verification

- Open Aandachtspunt aanmaken from Creatie. Choose map and coordinates. Check missing location, near point, selected location, validation, and save.
- Confirm the pair stacks in a 280–320 px panel.
- Follow [UI-rules.md](../UI-rules.md) section 6.
