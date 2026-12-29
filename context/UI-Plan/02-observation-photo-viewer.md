# Observation photo viewer

## Status

The deletion confirmation was implemented on 2026-12-29 in [FotoDeleteModal](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/FotoDeleteModal.tsx). Thumbnail keyboard access, Dutch control names and the remaining focus checks are open.

## Current gaps

In **Nabewerking → Vluchten zoeken → Waarnemingen → Foto's**, the shared viewer uses clickable images as thumbnail selectors. Those thumbnails are outside the keyboard tab order, and the arrow and toolbar actions have English accessible names. The observation delete button now asks for confirmation first. See the [icon and focus rules](../UI-rules.md#icons-and-motion), [shared destructive-action rule](../UI-rules.md#3-shared-components), and [Nabewerking inventory](../UI-rules.md#nabewerking).

## Planned change

- Make each thumbnail a labelled button with visible keyboard focus and a programmatically available selected state. Keep the thumbnail previews and previous and next controls.
- Give icon-only buttons Dutch accessible names and visible focus. Apply the same wording to the map-location button in the observation photo grid.
- Done: in the observation deletion flow, open the shared confirmation dialog and identify the active photo with its thumbnail and photo number. Submit the existing deletion handler only after confirmation. Keep the active photo on cancel and surface failures through the existing error path.
- Check focus when opening and closing the viewer and the confirmation. Return focus to the trigger, or to an available photo control if the triggering item was removed.

## Source files

- [Shared gallery and thumbnail strip](../../src/Components/Common/ImageGallery.tsx)
- [Viewer overlay and Escape handling](../../src/Components/Common/ImageGalleryLightModal.tsx)
- [Gallery icon buttons](../../src/Components/Common/ImageGalleryToolbarButtons.tsx)
- [Observation photo grid](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/FotoAttachmentGrid.tsx)
- [Observation attachment deletion](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/runFotoAttachmentDelete.ts)

## Acceptance checks

- [ ] Open photos from both a point and a geometry observation. Select a thumbnail directly with Tab and Enter or Space. Check visible focus, selected state, and Dutch names.
- [ ] Open and close the viewer with the keyboard. Check focus when the delete confirmation opens, closes, or returns to the viewer.
- [ ] With mock attachments, cancel and confirm deletion. Cancellation sends no request. Confirmation removes only the photo shown in the dialog. Check request failure and deletion of the last photo. Mocked cancel and confirm of one photo passed on 2026-12-29. Failure and last-photo deletion remain unverified.
- [ ] Check the read-only gallery entry points that share the viewer. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
