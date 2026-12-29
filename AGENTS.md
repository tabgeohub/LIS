# LIS website and backend

## What LIS is

LIS supports flight preparation, field inspections and office review. Three applications share one system:

- **Website** (`LIS/src`, React and ArcGIS): the office prepares flight plans and reviews results.
- **Backend** (`LIS/backend/src`, Express and PostgreSQL): serves both clients and stores plans, observations and attachment references. ArcGIS holds the photo files.
- **iPad app** (`LIS-iOS/LIS Mobile/LIS Mobile`, SwiftUI): inspectors download plans and record photos, observations and GPS tracks, also offline.

A flight moves through these stages: prepare on the website, release, download to the iPad, inspect, finish locally, upload (photos, then the plan, then logs), review on the website. Finishing on the iPad does not mean the server has the results.

Before answering a question or changing behavior that involves more than one application, read the [shared documentation](context/shared/README.md), the [flight lifecycle](context/shared/workflows/flight-lifecycle.md) and the [known mismatches](context/shared/known-issues/cross-project-mismatches.md). If the shared link is missing, use [LIS-Context](../LIS-Context/README.md). Then confirm against the current code. This overview is a summary, not evidence.

## Working here

Use the entry point for the task. Resolve these paths from the LIS repository root.

- For backend, Express, API or database work, start with [backend instructions](backend/AGENTS.md), [backend context](backend/context/README.md) and [shared documentation](backend/context/shared/README.md). When already in `backend/`, read `context/README.md` and `context/shared/README.md` directly.
- For website work, start with [website context](context/README.md) and [shared documentation](context/shared/README.md).
- For iOS work, start with [iOS instructions](../LIS-iOS/AGENTS.md) and [iOS context](../LIS-iOS/context/README.md).
- For cross-project work, read the guide for every project involved. They share one [LIS-Context repository](../LIS-Context/README.md). Use that path if a local link is absent.

Read the shared flight lifecycle, relevant contract and open findings before changing behavior. Inspect current branches and worktree changes in LIS and LIS-iOS. Check the actual implementations at both ends of a shared field.

Follow [the existing website instructions](context/AGENTS.md) and [UI rules](context/UI-rules.md) before any UI planning or change. Some referenced enhancement files may be unavailable. Preserve existing user edits. Open [backend guidance](backend/AGENTS.md) before working on backend paths. Website and backend share one Git history.

During implementation, update affected local guidance and shared documents before finishing. Record behavior, compatibility impact, verification and confirmed decisions. Keep issues open until verified. Follow shared maintenance/rules.md. Skip cosmetic churn, secrets and private data. If the shared folder is unavailable or read-only, report the specific pending documentation change. State what was documented. Respect read-only requests. Do not commit or push unless requested.
