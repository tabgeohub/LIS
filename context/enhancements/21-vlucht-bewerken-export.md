# 21 - Vlucht bewerken and Vliegroute exporteren

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vlucht bewerken and Vliegroute exporteren), and 6

## Goal

Keep the existing action labels, selection, and validation, and bring grouped flight fields and export controls onto 10 px cards and stacked 16 px labels.

## Current gaps

- Edit flight field groups use `rounded-lg`. Fields are not stacked.
- Export form uses `rounded-lg`.
- Step 2 already keeps **Vorige** left on export.

## Source files

- [src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight/FormElements.tsx](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight/FormElements.tsx)
- [src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren/index.tsx](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/VliegrouteExporteren/index.tsx)
- [src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/EditFlight)

## Required changes

- [ ] Use `rounded-card` on the grouped flight and export cards.
- [ ] Stack 16 px labels above full-width fields. Use `inputClass` / `labelClass` and 40 px fields if this workflow already uses spacious forms.
- [ ] Keep existing titles, validation, and footer order. Use `primary-button` for the principal save or export action.
- [ ] Keep loading and error text next to the action they describe.

## Out of scope

- Changing which flight fields are editable
- Changing export file format

## Verification

- Open a selected flight, edit fields, cancel, save, and export a route. Check validation and busy states.
- Follow [UI-rules.md](../UI-rules.md) section 6.
