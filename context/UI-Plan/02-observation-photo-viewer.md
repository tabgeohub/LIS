# Observation photo viewer

## Status

Implemented on 2026-12-29 and checked with automated tests and the real photo panel on mocked data. Open: the checks in the signed-in application marked below.

The viewer now uses the shared dialog library, so Tab stays inside it and Escape works from any control. Thumbnails are labelled buttons with a current state. When the photo that opened the viewer is deleted, focus moves to the shown photo, or to the empty photo panel after the last one ([restoreFotoFocus](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/restoreFotoFocus.ts)). The photos under **Waarnemingen bekijken** open with the keyboard too.

## Original gaps

The thumbnails were clickable images outside the keyboard tab order. The arrow and toolbar actions had English accessible names. Deletion started without confirmation. See the [icon and focus rules](../UI-rules.md#icons-and-motion), [shared destructive-action rule](../UI-rules.md#3-shared-components), and [Nabewerking inventory](../UI-rules.md#nabewerking).

## Planned change

- Make each thumbnail a labelled button with visible keyboard focus and a programmatically available selected state. Keep the thumbnail previews and previous and next controls.
- Give icon-only buttons Dutch accessible names and visible focus. Apply the same wording to the map-location button in the observation photo grid.
- In the observation deletion flow, open the shared confirmation dialog and identify the active photo with its thumbnail and photo number. Submit the existing deletion handler only after confirmation. Keep the active photo on cancel and surface failures through the existing error path.
- Check focus when opening and closing the viewer and the confirmation. Return focus to the trigger, or to an available photo control if the triggering item was removed.

## Source files

- [Shared gallery and thumbnail strip](../../src/Components/Common/ImageGallery.tsx)
- [Viewer overlay and Escape handling](../../src/Components/Common/ImageGalleryLightModal.tsx)
- [Gallery icon buttons](../../src/Components/Common/ImageGalleryToolbarButtons.tsx)
- [Observation photo grid](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/FotoAttachmentGrid.tsx)
- [Observation attachment deletion](../../src/Components/Nabewerking/VluchtenZoeken/Steps/Step2/Actions/Waarnemingen/common/Foto/runFotoAttachmentDelete.ts)

## Acceptance checks

- [x] Select a thumbnail directly with Tab and Enter or Space. Check visible focus, selected state, and Dutch names.
- [x] Open and close the viewer with the keyboard. Check focus when the delete confirmation opens, closes, or returns to the viewer.
- [x] With mock attachments, cancel and confirm deletion. Cancellation sends no request. Confirmation removes only the photo shown in the dialog. Check request failure and deletion of the last photo.
- [x] Check the read-only viewer with several photos at 320 px.
- [ ] In the signed-in application, open photos from a point observation, a geometry observation, a map marker, **Waarnemingen bekijken** and the Timeslider panel. Check the enlarged LIS display setting. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
