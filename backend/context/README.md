# LIS Backend context

Read [local source guide](backend/README.md), then [shared start](shared/README.md), [flight workflow](shared/workflows/flight-lifecycle.md) and [open issues](shared/known-issues/cross-project-mismatches.md).

Fallback without a local link is [LIS-Context](<../../../LIS-Context/README.md>). The shared directory is a local link to the same sibling repository used by all three projects. From that repository run node automation/install.mjs to restore links and hooks. Do not copy or commit the shared directory.

## Starting a backend chat

Desktop chats opened in LIS use the backend guide for backend work. From a terminal in LIS, run `node backend/context/start-codex.mjs` to start directly in this package. From inside backend, use `node context/start-codex.mjs`. Append `--check` to test sandboxed reads without starting a model session.

The [launcher](start-codex.mjs) keeps the desktop app's runtime registration local to the app. It uses the CLI on PATH or the isolated Windows CLI installed on this computer. A different machine needs its own Codex installation. No global settings are changed.
