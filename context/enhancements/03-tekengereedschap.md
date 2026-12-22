# 3 - Tekengereedschap

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (Tekengereedschap), and 6

## Goal

Bring the drawing flow onto 16 px type, 8 px controls, shared primary/destructive actions, and a persistent footer, while keeping Lijn / Veelhoek, draw instructions, and clear / save / cancel distinct.

## Current gaps

- Lijn and Veelhoek tiles use `text-[13px]`, `rounded-lg`, `border-slate-200`, and `bg-blue-50`.
- Draw instructions use `text-[13px] leading-5 text-slate-600`.
- **Alles wissen** is a custom `h-[35px] text-xs rounded-md text-red-700` control.
- **Opslaan** is a custom `h-[35px] text-xs` primary, not `primary-button`.
- Step 1 footer padding is `p-2` instead of the typical 12 px.
- Step 2 validation uses `text-red-500 text-xs`.
- Step 2 loading uses a custom spinner with `bg-gray-100/50` and `text-gray-600`.
- Step 2 form and buttons share `max-h-[97%] overflow-y-auto`, so the footer scrolls away.

## Source files

- [src/Components/Voorbereiding/DrawingTool/Step1/Options.tsx](../../src/Components/Voorbereiding/DrawingTool/Step1/Options.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step1/Text.tsx](../../src/Components/Voorbereiding/DrawingTool/Step1/Text.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step1/ClearButton.tsx](../../src/Components/Voorbereiding/DrawingTool/Step1/ClearButton.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step1/ConfirmButton.tsx](../../src/Components/Voorbereiding/DrawingTool/Step1/ConfirmButton.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step1/DrawingToolStep1Actions.tsx](../../src/Components/Voorbereiding/DrawingTool/Step1/DrawingToolStep1Actions.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step2/GeometryOmschrijvingField.tsx](../../src/Components/Voorbereiding/DrawingTool/Step2/GeometryOmschrijvingField.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step2/Buttons.tsx](../../src/Components/Voorbereiding/DrawingTool/Step2/Buttons.tsx)
- [src/Components/Voorbereiding/DrawingTool/Step2/index.tsx](../../src/Components/Voorbereiding/DrawingTool/Step2/index.tsx)

## Required changes

- [ ] Raise tile titles and instructions to `text-sm`. Keep the distinct selected state and existing geometry icons.
- [ ] Use token borders and `primary-muted` / `shell-selected` for the selected tile.
- [ ] Replace step 1 actions with shared primitives: destructive clear as `panel-action--danger` or equivalent compact danger, save as `primary-button`, cancel as `quiet-button` or `secondary-button`. Keep titles **Alles wissen**, **Opslaan**, and the existing cancel wording. Minimum height 36 px, 16 px labels, 8 px radius.
- [ ] Keep **Vorige** or clear on the left where the current step already places it, and remaining actions on the right.
- [ ] Raise validation to `text-sm` and `danger` / `shell-danger`. Pair the color with the existing message.
- [ ] Use `LoadingBars` or the existing calm placeholder for save pending. Use token colors.
- [ ] Keep the step 2 body scrollable and the action footer outside that scroll region.

## Out of scope

- Changing sketch tools, geometry type, or save payload
- Renaming Lijn / Veelhoek

## Verification

- Open Tekengereedschap from the Creatie ribbon. Draw a line and a polygon. Check selected tiles, empty save, clear, cancel, validation, and pending save.
- Confirm 16 px titles in a 280–320 px panel and at enlarged LIS scale.
- Follow [UI-rules.md](../UI-rules.md) section 6.
