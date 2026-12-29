# Installer deletion confirmation

## Current gap

On `/installations`, **Delete current installer** calls the delete handler immediately. The [shared destructive-action rule](../UI-rules.md#3-shared-components) requires a confirmation that identifies the affected item.

## Planned change

- Open the shared confirmation dialog from **Delete current installer**. Show the current installer's file name and its version when available. Keep the dialog wording in English, consistent with the administration route.
- Run the existing delete handler after explicit confirmation. Use `danger-button` for the final action and provide a cancel action. Disable repeat submission while deletion is pending.
- Keep the installer card visible on cancel or failure. Use the existing pending and error states. Disable the delete entry while installer details are loading or there is no current installer to identify.

## Source files

- [Installations page and delete handler](../../src/Components/InstallationsPage/index.tsx)
- [Admin upload form and delete trigger](../../src/Components/InstallationsPage/AdminUploadForm.tsx)
- [Installer metadata display](../../src/Components/InstallationsPage/LatestInstallerCard.tsx)
- [Shared confirmation dialog](../../src/Components/Common/ConfirmModalChrome.tsx) and [English admin example](../../src/Components/DashboardPage/AllUsersTable/DeleteConfirmModal.tsx)

## Acceptance checks

- [ ] With a mock installer, opening the dialog shows the file name and available version. Opening and cancelling make zero delete requests.
- [ ] Confirming sends one delete request, shows pending feedback, and then shows the empty installer state on success.
- [ ] A failed request leaves the installer visible and surfaces an error. The action can be retried.
- [ ] Verify keyboard focus, dialog dismissal, the empty and loading states, and the existing non-admin view. Follow the [UI verification checklist](../UI-rules.md#6-before-delivering-a-ui-change).
