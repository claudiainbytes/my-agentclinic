# Validation: MVP (roadmap 1.1 to 4.3)

The work is complete and mergeable when every box below is checked.

## Functional: end-to-end walkthrough
Start the backend (`3001`) and frontend (`3000`) from a fresh clone, following only the README.
- [x] The home page loads and still shows the backend status as healthy (0.3 not broken). <!-- check:mvp-home-status -->
- [x] **1.1** `/agents` lists the seeded agents. <!-- check:mvp-agents-list -->
- [x] **1.2** `/agents/new` creates an agent; it appears in the list and persists after restarting the backend. <!-- check:mvp-agent-create -->
- [x] **1.3** Clicking an agent opens `/agents/[id]`; an unknown id shows a clear not-found state. <!-- check:mvp-agent-detail -->
- [x] **2.1** `/ailments` lists the seeded ailments. <!-- check:mvp-ailments-list -->
- [x] **2.2** A seeded agent's detail page shows its ailments; a newly created agent shows an empty ailments state. <!-- check:mvp-agent-ailments -->
- [x] **3.1** `/therapies` lists the seeded therapies with their durations. <!-- check:mvp-therapies-list -->
- [x] **3.2** Each ailment shows the therapies that address it. <!-- check:mvp-therapy-ailments -->
- [x] **4.1** `/appointments/new` books an appointment by choosing an agent, a therapy, and a time; the booking is saved. <!-- check:mvp-book -->
- [x] **4.2** `/appointments` shows the booking in the schedule, ordered by time. <!-- check:mvp-appointments-list -->
- [x] **4.3** Clicking an appointment opens its detail page showing agent, therapy, and time. <!-- check:mvp-appointment-detail -->
- [x] Every nav item in the header leads to a working page. <!-- check:mvp-nav -->
- [x] Invalid input (blank agent name, missing time, unknown agent or therapy) shows a clear error and saves nothing. <!-- check:mvp-invalid -->

## Backend API checks
Verified with supertest e2e tests or curl against the running backend.
- [x] `GET /agents`, `/ailments`, `/therapies`, `/appointments` return 200 with JSON arrays. <!-- check:mvp-api-lists -->
- [x] `GET /agents/:id`, `/ailments/:id`, `/appointments/:id` return 200 with the expected embedded data, and 404 for an unknown id. <!-- check:mvp-api-details -->
- [x] `POST /agents` returns 201 with the new agent; 400 for a missing or blank `name`. <!-- check:mvp-api-post-agents -->
- [x] `POST /appointments` returns 201 for a valid booking; 400 for an invalid time; 400/404 for an unknown agent or therapy. <!-- check:mvp-api-post-appointments -->
- [x] `GET /health` still returns OK. <!-- check:mvp-health -->
- [x] Starting the backend twice does not duplicate seed data. <!-- check:mvp-seed-once -->

## Quality gates
Run in both `backend/` and `frontend/`.
- [x] `npm run build` succeeds with TypeScript `strict` on. <!-- check:mvp-build -->
- [x] `npm run lint` reports no errors. <!-- check:mvp-lint -->
- [x] Vitest tests pass (`backend:test:vitest` and `frontend:test` from the repo root), covering each module/page added. <!-- check:mvp-vitest -->
- [x] Existing backend Jest tests still pass. <!-- check:mvp-jest -->

## Browser check
- [ ] The walkthrough above works in current Chrome, Firefox, and Safari or Edge, with no console errors on any page. <!-- check:mvp-browser -->

## Cleanup and docs
- [x] The SQLite database file and `.next` / `node_modules` are git-ignored; no database or build output is committed. <!-- check:mvp-gitignore -->
- [x] `README.md` covers running both apps, how the database is seeded and reset, and the API endpoints. <!-- check:mvp-readme -->
- [x] `specs/tech-stack.md` names the SQLite driver and validation libraries actually used. <!-- check:mvp-techstack -->
- [x] `CHANGELOG.md` has entries for the MVP work. <!-- check:mvp-changelog -->

## Scope guard
- [x] No dashboard overview, theming, or styling work beyond the minimal skeleton styles (phase 5). <!-- check:mvp-scope-styling --> — _superseded: Pico.css styling and the dark/light theme toggle were added after the MVP_
- [x] No create/edit/delete for ailments or therapies, no edit/delete for agents or appointments, no authentication. <!-- check:mvp-scope-no-crud -->

## Merge readiness
- [x] All changes are on branch `mvp`, with one clear commit per roadmap item and a PR to `main`. <!-- check:mvp-branch-pr -->
- [ ] A fresh clone, following only the README, reaches the working walkthrough above. <!-- check:mvp-fresh-clone -->
