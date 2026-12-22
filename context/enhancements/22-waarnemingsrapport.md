# 22 - Waarnemingsrapport aanmaken

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Waarnemingsrapport aanmaken), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep the flight, observation/report inputs, and output steps clear, and bring report status cards and error feedback onto the shared radius and danger tokens.

## Current gaps

- Error banner has no `text-sm`, uses `rounded-md`, and `border-red-300 bg-red-50 text-red-800`.
- Loading and success phases use `rounded-lg`. Loading error text uses `text-red-600`.
- Selectable flight cards inherit `.flight-plan-card` 8 px radius.
- CreateReport already uses selectable cards, concise summaries, and 16 px copy on the main steps.

## Source files

- [src/Components/Nabewerking/CreateReport/Steps/Step3/components/ErrorBanner.tsx](../../src/Components/Nabewerking/CreateReport/Steps/Step3/components/ErrorBanner.tsx)
- [src/Components/Nabewerking/CreateReport/Steps/Step3/components/LoadingPhase.tsx](../../src/Components/Nabewerking/CreateReport/Steps/Step3/components/LoadingPhase.tsx)
- [src/Components/Nabewerking/CreateReport/Steps/Step3/components/SuccessPhase.tsx](../../src/Components/Nabewerking/CreateReport/Steps/Step3/components/SuccessPhase.tsx)
- [src/Components/Nabewerking/CreateReport](../../src/Components/Nabewerking/CreateReport)
- [src/index.css](../../src/index.css) — `.flight-plan-card`

## Required changes

- [ ] Raise error text to `text-sm`. Use danger tokens and an 8–10 px radius. Pair color with the existing message and `role="alert"` if missing.
- [ ] Use `rounded-card` on loading and success cards.
- [ ] After shared flight-card work, keep flight selection on 16 px summary cards.
- [ ] Keep loading and status visible near the action they describe. Keep entered values on retry.

## Out of scope

- Changing PDF layout or report contents
- Changing which flights can be reported

## Verification

- Create a report through flight selection, inputs, loading, error, and success. Retry after a failure and confirm entered values remain.
- Follow [UI-rules.md](../UI-rules.md) section 6.
