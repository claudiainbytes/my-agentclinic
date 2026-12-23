# Requirements: MVP (roadmap 1.1 to 4.3)

## Scope

In scope (the core loop, phases 1 to 4):
- **1.1 List agents**: `GET /agents` and a dashboard list.
- **1.2 Add an agent**: `POST /agents` and a create form; the new agent shows in the list.
- **1.3 Agent detail**: `GET /agents/:id` and a detail page opened from the list.
- **2.1 List ailments**: `GET /ailments` and a dashboard list.
- **2.2 Assign ailments to an agent**: the agent detail page shows that agent's ailments.
- **3.1 List therapies**: `GET /therapies` and a dashboard list.
- **3.2 Link therapies to ailments**: show which therapies address each ailment.
- **4.1 Book an appointment**: `POST /appointments` and a form that picks an agent and a therapy; the booking is saved.
- **4.2 List appointments**: `GET /appointments` and a dashboard schedule view.
- **4.3 Appointment detail**: `GET /appointments/:id` and a page showing agent, therapy, and time.
- SQLite persistence in the backend (first needed here), seeded with sample data.
- Real navigation: the placeholder nav items from 0.2 become working links.
- Vitest tests in both apps, plus README updates.

Out of scope:
- **5.1 Dashboard overview**, **5.2 Visual pass**, and the **5.3 Browser check** as a roadmap phase (styling stays at the minimal level of the skeleton). A light manual browser check is still part of MVP validation.
- Creating or editing ailments and therapies (they are read-only seed data).
- Editing or deleting agents or appointments, cancelling bookings.
- Assigning ailments to agents through the UI (assignments come from seed data and are shown only; see Decisions).
- Authentication, authorization, Docker, CI, pagination, search.
- Legacy browsers and real clinical advice (mission non-goals).

## Decisions

- **Delivery**: all work on one `mvp` branch with one PR to `main`. Earlier phases were one PR each; here a single PR carries the whole core loop, with one commit per roadmap item.
- **Backend modules**: one NestJS module per feature (`agents`, `ailments`, `therapies`, `appointments`), per `tech-stack.md`. Each exposes a REST controller and a service.
- **Database**: SQLite in a single local file (`backend/data/agentclinic.db`, git-ignored), accessed through a small database module. Driver choice (for example `better-sqlite3`) is made in the plan; no ORM unless needed.
- **Seed data**: the database is created and seeded on first start, idempotently. Ailments, therapies, and the ailment/therapy links are read-only seed data with playful names (for example "Prompt fatigue", "Context window anxiety", "Hallucination guilt"). A few sample agents are seeded so the list is not empty; users can add more through the form.
- **Data model**:
  - `agents(id, name, description, created_at)`; `name` is required.
  - `ailments(id, name, description)`.
  - `therapies(id, name, description, duration_minutes)`.
  - `agent_ailments(agent_id, ailment_id)`: which ailments an agent has (seeded).
  - `therapy_ailments(therapy_id, ailment_id)`: which therapies address which ailment (seeded).
  - `appointments(id, agent_id, therapy_id, scheduled_at, created_at)`.
- **Agent ailments are seeded, not editable**: the roadmap's 2.2 only requires showing an agent's ailments on its detail page. New agents created through the form start with no ailments. Assignment UI is deferred.
- **Booking**: the form takes an agent, a therapy, and a date/time (`scheduled_at`, ISO 8601). Validation rejects unknown agent or therapy (404/400) and a missing or invalid time (400). No conflict or availability checks in the MVP.
- **Validation of input**: NestJS `ValidationPipe` with DTOs (`class-validator`) on all POST bodies.
- **API shape**: JSON REST, plural resource names, ids are integers. Detail endpoints embed related data: agent includes its `ailments`; ailment includes its `therapies`; appointment includes its `agent` and `therapy`.
- **CORS**: enabled on the backend for `http://localhost:3000` (the existing health call from 0.3 must keep working).
- **Frontend**: Next.js App Router routes `/agents`, `/agents/new`, `/agents/[id]`, `/ailments`, `/therapies`, `/appointments`, `/appointments/new`, `/appointments/[id]`. The home page keeps the shell and backend status. Data is fetched from the backend base URL already used by 0.3.
- **Styling**: minimal, as in the skeleton. Attractive styling is phase 5.2 and is not part of the MVP.
- **Tooling**: strict TypeScript, npm, ESLint, Vitest for new tests in both apps (per `tech-stack.md`); existing Jest tests stay. Ports stay 3000 (frontend) and 3001 (backend).

## Context

- Mission goals 2 and 3 drive this work: one dashboard for everything, and the core features (agents, ailments, therapies, appointments) with their relationships: agents have ailments, therapies address ailments, agents book appointments for therapies.
- Phase 0 is complete: the backend serves `GET /health`, the frontend shell loads and shows backend status. See `specs/2026-12-17-backend-skeleton` and `specs/2026-12-18-frontend-skeleton`.
- The roadmap says each phase must be shippable alone, so the plan keeps each roadmap item as its own commit that leaves the app working.
- Tone is playful but credible: seed copy can be funny; the UI and error messages must be clear.
