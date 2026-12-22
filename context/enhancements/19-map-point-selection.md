# 19 - Map point selection and follow-up

Status: Partial  
Rules: [UI-rules.md](../UI-rules.md) sections 3, 5 (Map point selection and follow-up), and 6  
Depends on: [01-shared-chrome.md](01-shared-chrome.md)

## Goal

Keep compact point details, the Ja/Nee add-to-plan question, and distinct removal confirmation, and bring leftover edit, delete, attachment, and plan-info chrome onto the shared rules.

## Current gaps

- Add-to-plan already uses 40 px Ja/Nee radios, a 40 px instruction tile, selection count, destination cards, and success with the actual destination.
- Details labels/values are already 16 px. Detail cards use `rounded-lg` and `bg-blue-50`.
- `.panel-action` is `min-h-[34px]`. Compact actions are 36 px.
- Edit step 1 card uses `rounded-lg`. The checkbox is 16 px but not `checkboxClass`. Loading uses `bg-gray-100`, `text-blue-500`, and `text-gray-500`.
- Delete confirmation uses `rounded-lg border-red-200 bg-red-50 text-red-700`.
- Edit step 2 help says **update**. Labels are **Longitude** / **Latitude**. Cards use `rounded-lg`.
- Attachment thumbnails use `shadow-md`. Alt text is `Attachment ${attachment.id}`.
- ViewPlans `PlanInformationPanel` puts **Vorige** in a `justify-end` footer. Plan fields are unstacked and use `"Datum: "` / `"Aanvullende info:"`.

## Source files

- [src/Components/Voorbereiding/SelectedPoint/SelectedPointDetails/index.tsx](../../src/Components/Voorbereiding/SelectedPoint/SelectedPointDetails/index.tsx)
- [src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1.tsx](../../src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1.tsx)
- [src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1Buttons.tsx](../../src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step1Buttons.tsx)
- [src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step2/Step2Sub2.tsx](../../src/Components/Voorbereiding/SelectedPoint/EditPointDetails/Steps/Step2/Step2Sub2.tsx)
- [src/Components/Voorbereiding/SelectedPoint/DeletePoint/index.tsx](../../src/Components/Voorbereiding/SelectedPoint/DeletePoint/index.tsx)
- [src/Components/Voorbereiding/SelectedPoint/ViewPlans/PlanAttachmentGrid.tsx](../../src/Components/Voorbereiding/SelectedPoint/ViewPlans/PlanAttachmentGrid.tsx)
- [src/Components/Voorbereiding/SelectedPoint/AddToPlan](../../src/Components/Voorbereiding/SelectedPoint/AddToPlan)
- [src/Components/Common/PlanInformationPanel.tsx](../../src/Components/Common/PlanInformationPanel.tsx)
- [src/Components/Common/PlanInformationFields.tsx](../../src/Components/Common/PlanInformationFields.tsx)
- [src/index.css](../../src/index.css) — `.panel-action`
- [src/constants/content.json](../../src/constants/content.json)

## Required changes

- [ ] Leave Add-to-plan structure in place.
- [ ] Use `rounded-card` and token tiles on detail, edit, and delete cards. Use danger tokens on delete confirmation. Keep the affected point visible before delete.
- [ ] Raise `.panel-action` to 36 px minimum height.
- [ ] Use `checkboxClass` and token loading colors on edit.
- [ ] Change **update**, **Longitude**, and **Latitude** to Dutch labels.
- [ ] Remove thumbnail shadows. Use a light border. Give attachments Dutch alt text from the point or file name.
- [ ] Put **Vorige** on the left of the plan-information footer. Stack plan field labels without trailing colon-only layout if the shared form pattern is labels above values.

## Out of scope

- Changing add-to-plan branching
- Changing delete APIs

## Verification

- Select a map point. Open details, edit, delete confirmation, view plans, and add to plan for Ja and Nee. Check success destination text.
- Follow [UI-rules.md](../UI-rules.md) section 6.
