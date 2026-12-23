# Plan: MVP (roadmap 1.1 to 4.3)

All work is on the `mvp` branch. Groups are ordered by roadmap phase; later groups depend on earlier ones. Make one commit per roadmap item (named in each heading), keeping the app working after each.

## 0. Foundations for data
1. Add a SQLite driver to `backend/` (for example `better-sqlite3` plus `@types/better-sqlite3`) and `class-validator` / `class-transformer`.
2. Create a `database` module that opens `backend/data/agentclinic.db` (path overridable by env var for tests; tests use in-memory), creates the tables from `requirements.md`, and exposes the connection.
3. Add `backend/data/` to `.gitignore`.
4. Enable a global `ValidationPipe` and CORS for `http://localhost:3000` in `main.ts`.
5. Add a seed step that runs on startup and is idempotent (only inserts when tables are empty). Seed ailments, therapies, `therapy_ailments`, a few agents, and `agent_ailments`.
6. Frontend: add a small API helper (base URL from the existing config, typed `fetch` wrapper) and shared TypeScript types for Agent, Ailment, Therapy, Appointment.
7. Replace the plain-text nav in the shell with working `Link`s (routes may 404 until their group lands, so add each link in the group that creates the route).

## 1. Agents
### 1.1 List agents
1. Backend: `agents` module with `GET /agents`.
2. Backend tests (Vitest): service and controller return the seeded agents.
3. Frontend: `/agents` page lists agents (name, description); empty state message; link in the nav.
4. Frontend test: renders agents from a mocked API response and the empty state.

### 1.2 Add an agent
1. Backend: `POST /agents` with a DTO (`name` required, `description` optional); returns 201 with the created agent; 400 on invalid input.
2. Backend tests: valid create, missing name, blank name.
3. Frontend: `/agents/new` form; on success redirect to `/agents` where the new agent appears; show validation errors.
4. Frontend test: submits the form and shows an error for a missing name.

### 1.3 Agent detail
1. Backend: `GET /agents/:id` returning the agent; 404 if not found.
2. Frontend: `/agents/[id]` detail page; each row on `/agents` links to it; not-found state.
3. Tests: backend 200/404; frontend renders detail from a mocked response.

## 2. Ailments
### 2.1 List ailments
1. Backend: `ailments` module with `GET /ailments`.
2. Frontend: `/ailments` list page and nav link.
3. Tests for both sides.

### 2.2 Assign ailments to an agent
1. Backend: extend `GET /agents/:id` to include the agent's `ailments` (from `agent_ailments`).
2. Frontend: show the ailments on the agent detail page, with an empty state for new agents.
3. Tests: seeded agent returns its ailments; a newly created agent returns an empty list; detail page renders both cases.

## 3. Therapies
### 3.1 List therapies
1. Backend: `therapies` module with `GET /therapies` (includes `duration_minutes`).
2. Frontend: `/therapies` list page and nav link.
3. Tests for both sides.

### 3.2 Link therapies to ailments
1. Backend: add `GET /ailments/:id` returning the ailment with the `therapies` that address it (404 if unknown); `GET /therapies` also includes each therapy's addressed ailments.
2. Frontend: show therapies per ailment (an ailment detail page at `/ailments/[id]`, linked from the ailments list, or an inline list; decide at implementation, keep it simple).
3. Tests for both sides.

## 4. Appointments
### 4.1 Book an appointment
1. Backend: `appointments` module with `POST /appointments` (`agentId`, `therapyId`, `scheduledAt` ISO 8601); 201 on success; 400 for a missing/invalid time or ids; 404 or 400 for an unknown agent or therapy.
2. Backend tests: valid booking persisted, unknown agent, unknown therapy, invalid time.
3. Frontend: `/appointments/new` form with agent select, therapy select, and a date/time input; success goes to the appointment's detail page or the list.
4. Frontend test: the form loads agents and therapies, submits, and shows errors.

### 4.2 List appointments
1. Backend: `GET /appointments` ordered by `scheduled_at`, each item with agent and therapy names.
2. Frontend: `/appointments` schedule view (time, agent, therapy), "Book" button linking to the form, nav link, empty state.
3. Tests for both sides.

### 4.3 Appointment detail
1. Backend: `GET /appointments/:id` with embedded `agent` and `therapy`; 404 if unknown.
2. Frontend: `/appointments/[id]` showing agent, therapy, and time; rows in the list link to it; not-found state.
3. Tests for both sides.

## 5. Quality and docs
1. Add `backend:test:vitest` coverage for all new backend modules and keep existing Jest tests passing.
2. Add backend API checks for every endpoint (supertest e2e or a documented curl script) covering status codes and response shape.
3. Confirm `npm run build`, `npm run lint`, and tests pass in both `backend/` and `frontend/`.
4. Update `README.md`: how the database is created and seeded, how to reset it (delete `backend/data/agentclinic.db`), the list of API endpoints, and running both apps together.
5. Update `specs/tech-stack.md` with the chosen SQLite driver and validation libraries.
6. Add `CHANGELOG.md` entries via the `/changelog` skill.

## 6. Final check
1. Walk through every item in `validation.md`, including the end-to-end walkthrough from a fresh clone and the browser check.
2. Push the `mvp` branch and open a PR to `main`.
