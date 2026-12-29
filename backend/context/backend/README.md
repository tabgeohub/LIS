# Backend source guide

Express and TypeScript. Start with src/server.ts, src/configure/registerApplicationRoutes.ts and the relevant router in src/routes. Query builders live in src/helpers/queries and SQL in src/helpers/repositories. Use src/routes/flightPlans/planAccess.ts to trace identity and region.

For delivery compare src/routes/finished_plans/iosFinishedPlanOperations.ts with src/helpers/finished-plans/createFinishedPlanDb.ts and both client implementations. Check src/routes/arcgis and src/routes/logs separately. Review the historical IOS-UPLOAD-V2-HANDOFF.md against current tests, particularly accepted statuses. Use injected database and provider fixtures. Run package scripts from this directory. Do not stage unrelated website work.
