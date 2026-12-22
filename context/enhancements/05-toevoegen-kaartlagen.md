# 5 - Toevoegen kaartlagen

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (Other supported tools), and 6

## Goal

Restyle the map-layer search step with 16 px labels, shared fields, and token colors, while keeping the current search instructions and URL example.

## Current gaps

- Body, label, and hint copy use `text-[12px]`.
- The search field is `border-gray-200 border-[1px] rounded-md px-2 py-1` without `inputClass`, `labelClass`, 8 px control radius as a named token, or a 36 px minimum height.
- The visible label **Zoeken naar kaartlagen** is not a stacked 16 px `labelClass`.

## Source files

- [src/Components/HomePageTools/ToevoegenKaartlagen/index.tsx](../../src/Components/HomePageTools/ToevoegenKaartlagen/index.tsx)
- [src/Components/HomePageTools/ToevoegenKaartlagen/Step1/index.tsx](../../src/Components/HomePageTools/ToevoegenKaartlagen/Step1/index.tsx)
- [src/Components/HomePageTools/ToevoegenKaartlagen/Step1/Buttons.tsx](../../src/Components/HomePageTools/ToevoegenKaartlagen/Step1/Buttons.tsx)

## Required changes

- [ ] Raise instruction, label, and hint text to `text-sm`. Keep the existing Dutch wording and the MapServer URL example.
- [ ] Place a 16 px label above a full-width `inputClass` field with 8 px radius and a visible 2 px focus ring.
- [ ] Use `primary-button` for **Zoeken** if that remains the principal action. Keep **Annuleren** or the current secondary action wording.
- [ ] Keep later result, loading, empty, and error states on the same form and feedback primitives.

## Out of scope

- Changing which services are queried
- Adding new layer types

## Verification

- Open Toevoegen kaartlagen from Tools. Search by name and by URL. Check empty, loading, results, and error states.
- Confirm 16 px labels at default and enlarged LIS scale.
- Follow [UI-rules.md](../UI-rules.md) section 6.
