# Website source guide

React, Vite and TypeScript. Start with src/App.tsx and src/Components/Common/ArcGISAuthProvider.tsx. URL selection lives in src/helpers/http/getBackEndUrl.ts. Reads use src/api-hooks, including regional list, single-plan and path queries.

Preparation starts in src/Components/Voorbereiding and src/Components/HomePage/hooks/flightPlan. Review and reports live under src/Components/Nabewerking. Check partial and full detail independently. For display changes compare src/Types/finished_plans.ts against runtime JSON. Consult the local UI rules before UI work. The root npm start script starts both servers. Use focused Vitest tests for changed behavior.
