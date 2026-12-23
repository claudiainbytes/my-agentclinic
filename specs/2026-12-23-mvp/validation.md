# Validation: MVP (roadmap 1.1 to 4.3)

The work is complete and mergeable when every box below is checked.

## Functional: end-to-end walkthrough
Start the backend (`3001`) and frontend (`3000`) from a fresh clone, following only the README.
- [ ] The home page loads and still shows the backend status as healthy (0.3 not broken).
- [ ] **1.1** `/agents` lists the seeded agents.
- [ ] **1.2** `/agents/new` creates an agent; it appears in the list and persists after restarting the backend.
- [ ] **1.3** Clicking an agent opens `/agents/[id]`; an unknown id shows a clear not-found state.
- [ ] **2.1** `/ailments` lists the seeded ailments.
- [ ] **2.2** A seeded agent's detail page shows its ailments; a newly created agent shows an empty ailments state.
- [ ] **3.1** `/therapies` lists the seeded therapies with their durations.
- [ ] **3.2** Each ailment shows the therapies that address it.
- [ ] **4.1** `/appointments/new` books an appointment by choosing an agent, a therapy, and a time; the booking is saved.
- [ ] **4.2** `/appointments` shows the booking in the schedule, ordered by time.
- [ ] **4.3** Clicking an appointment opens its detail page showing agent, therapy, and time.
- [ ] Every nav item in the header leads to a working page.
- [ ] Invalid input (blank agent name, missing time, unknown agent or therapy) shows a clear error and saves nothing.

## Backend API checks
Verified with supertest e2e tests or curl against the running backend.
- [ ] `GET /agents`, `/ailments`, `/therapies`, `/appointments` return 200 with JSON arrays.
- [ ] `GET /agents/:id`, `/ailments/:id`, `/appointments/:id` return 200 with the expected embedded data, and 404 for an unknown id.
- [ ] `POST /agents` returns 201 with the new agent; 400 for a missing or blank `name`.
- [ ] `POST /appointments` returns 201 for a valid booking; 400 for an invalid time; 400/404 for an unknown agent or therapy.
- [ ] `GET /health` still returns OK.
- [ ] Starting the backend twice does not duplicate seed data.

## Quality gates
Run in both `backend/` and `frontend/`.
- [ ] `npm run build` succeeds with TypeScript `strict` on.
- [ ] `npm run lint` reports no errors.
- [ ] Vitest tests pass (`backend:test:vitest` and `frontend:test` from the repo root), covering each module/page added.
- [ ] Existing backend Jest tests still pass.

## Browser check
- [ ] The walkthrough above works in current Chrome, Firefox, and Safari or Edge, with no console errors on any page.

## Cleanup and docs
- [ ] The SQLite database file and `.next` / `node_modules` are git-ignored; no database or build output is committed.
- [ ] `README.md` covers running both apps, how the database is seeded and reset, and the API endpoints.
- [ ] `specs/tech-stack.md` names the SQLite driver and validation libraries actually used.
- [ ] `CHANGELOG.md` has entries for the MVP work.

## Scope guard
- [ ] No dashboard overview, theming, or styling work beyond the minimal skeleton styles (phase 5).
- [ ] No create/edit/delete for ailments or therapies, no edit/delete for agents or appointments, no authentication.

## Merge readiness
- [ ] All changes are on branch `mvp`, with one clear commit per roadmap item and a PR to `main`.
- [ ] A fresh clone, following only the README, reaches the working walkthrough above.
