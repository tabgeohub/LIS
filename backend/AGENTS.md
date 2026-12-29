# LIS Backend

Use this directory (`LIS/backend`) as the base for all paths below. From the LIS root, prefix them with `backend/`. Start with [local context](context/README.md) and [LIS-Context](context/shared/README.md). If the shared link is absent, use [the sibling repository](../../LIS-Context/README.md). Read the [flight lifecycle](context/shared/workflows/flight-lifecycle.md), [HTTP contracts](context/shared/contracts/api-endpoints.md) and [open findings](context/shared/known-issues/cross-project-mismatches.md) before changing behavior.

The website prepares flight plans. iOS downloads prepared plans and records inspections offline. Local finish queues a package. Delivery sends photos, submits the plan, then sends logs. The server stores finished rows, route and photo references for the website. Verify this sequence against the current branches and files in both repositories. If the runtime cannot read files, report that limitation and distinguish this overview from verified source behavior.

This is the backend package inside the LIS repository. Keep website, legacy and iOS behavior distinct. Inspect regional authorization, transaction boundaries and retries before changing a writer. Avoid connecting to real services for tests. Importing src/db.ts starts a connection check.

For an explicitly requested standalone backend CLI session use `node context/start-codex.mjs` from this directory. Use `--check` for a local file-access test. Regular chats should read the guides directly.

During implementation, update affected local guidance and shared documents before finishing. Record behavior, compatibility impact, verification and confirmed decisions. Keep issues open until verified. Follow shared maintenance/rules.md. Skip cosmetic churn, secrets and private data. If the shared folder is unavailable or read-only, report the specific pending documentation change. State what was documented. Respect read-only requests. Do not commit or push unless requested.
