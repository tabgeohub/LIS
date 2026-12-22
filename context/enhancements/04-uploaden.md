# 4 - Uploaden

Status: Does not apply  
Rules: [UI-rules.md](../UI-rules.md) sections 2, 3, 5 (Other supported tools), and 6

## Goal

Restyle the upload tool with the same form, card, and feedback primitives as the other Tools flows, while keeping the current Dutch instructions and supported formats.

## Current gaps

- The panel uses `text-gray-700`, `font-bold text-black`, a `border-2 border-black` note, and a `border-2 border-gray-300` file well.
- The file control is a raw `<input type="file">` without `inputClass`, 8 px radius, or a 36/40 px labelled field treatment.
- Ordinary body text has no `text-sm` guarantee from shared chrome.

## Source files

- [src/Components/HomePageTools/Uploaden/index.tsx](../../src/Components/HomePageTools/Uploaden/index.tsx)
- [src/Components/HomePageTools/Uploaden/Step1/index.tsx](../../src/Components/HomePageTools/Uploaden/Step1/index.tsx)
- [src/Components/Common/FormComponents](../../src/Components/Common/FormComponents)
- [src/Components/HomePageTools/Exporter](../../src/Components/HomePageTools/Exporter) as the nearby Tools reference

## Required changes

- [ ] Present the instructions in a white `rounded-card` with a 1 px shell border and 16 px text.
- [ ] Keep the supported-format list and the performance note. Use the warning-card tokens for the note if it remains a caution.
- [ ] Put a 16 px label above the file control. Style the control with the shared field border, 8 px radius, and visible focus.
- [ ] Keep existing titles and the current upload action order. Use `primary-button` for the principal action when that action is present.
- [ ] Show loading, error, and success with text plus color or icon. Keep the chosen file visible on retry.

## Out of scope

- Adding new file formats
- Changing temporary map-layer behavior

## Verification

- Open Uploaden from Tools. Check empty, file selected, invalid file, loading, error, and success if those states exist.
- Confirm the panel remains usable at 280–320 px and at enlarged LIS scale.
- Follow [UI-rules.md](../UI-rules.md) section 6.
