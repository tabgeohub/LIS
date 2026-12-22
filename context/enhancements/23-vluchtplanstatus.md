# 23 - Vluchtplanstatus aanpassen

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Vluchtplanstatus aanpassen), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep compact flight selection and clearly labelled status choices, and bring the confirmation warning onto the warning-card tokens.

## Current gaps

- Confirm modal warning uses `rounded-lg border-amber-300 bg-amber-50 text-amber-950` instead of `#FFFBEB` / `#FDE68A` / `#78350F`.
- Flight list inherits `.flight-plan-card` 8 px radius.
- The list already uses compact selection, 16 px empty copy, and a confirmation that shows the current plan. Current and proposed states stay distinguishable.

## Source files

- [src/Components/Nabewerking/ChangeFlightPlanStatus/index.tsx](../../src/Components/Nabewerking/ChangeFlightPlanStatus/index.tsx)
- [src/Components/Nabewerking/ChangeFlightPlanStatus/ConfirmModal.tsx](../../src/Components/Nabewerking/ChangeFlightPlanStatus/ConfirmModal.tsx)
- [src/index.css](../../src/index.css) — `.flight-plan-card`

## Required changes

- [ ] Restyle the confirmation warning with the warning-card tokens and 16 px text. Keep current and proposed status visible.
- [ ] After shared flight-card work, keep selection cards on 10 px radius and token selected fill.
- [ ] Keep the existing confirmation as the final action. Use shared dialog chrome if the modal is touched.

## Out of scope

- Changing which status transitions are allowed

## Verification

- Open Vluchtplanstatus aanpassen. Select a flight, change status, cancel, and confirm. Check empty list and disabled confirm.
- Follow [UI-rules.md](../UI-rules.md) section 6.
