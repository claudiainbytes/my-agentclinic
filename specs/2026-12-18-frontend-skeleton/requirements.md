# Requirements: Frontend skeleton (roadmap 0.2)

## Scope

In scope:
- A Next.js app in `frontend/` (App Router, TypeScript) that starts and serves a home page.
- An empty dashboard shell on the home page: app title, simple navigation placeholders, and an empty main area.
- Strict TypeScript, Vitest tests, lint, and a working build.
- README instructions for installing and running the frontend.
- Root convenience scripts that delegate to `frontend/`, like the existing `backend:*` ones.

Out of scope (later phases):
- Calling the backend or showing backend status (0.3).
- Agents, ailments, therapies, and appointments pages (phases 1 to 4).
- Visual polish, theming, and the browser check (phase 5).
- Authentication, Docker, CI.

## Decisions

- **Layout**: `frontend/` is its own app with its own `package.json`, separate from `backend/`, per `tech-stack.md` ("two separate apps").
- **Router**: Next.js App Router with `src/` directory, so pages live in `frontend/src/app`.
- **Tooling**: TypeScript with `strict` on, npm, ESLint (Next default), Vitest for tests (per `tech-stack.md`), current Node LTS.
- **Port**: Next.js default `3000`. The backend already uses `3001`.
- **Shell**: a header with the "AgentClinic" title, a nav listing placeholders (Agents, Ailments, Therapies, Appointments) that are plain text for now, and an empty main area. No real routes yet.
- **Styling**: minimal plain CSS from the template. Attractive styling is phase 5.2.

## Context

- Mission goals 1 (reliable TypeScript stack) and 2 (easy access through a dashboard) drive this phase.
- The roadmap says each phase must be shippable alone. 0.2 is "done when the home page loads".
- 0.3 will add the backend health call to this shell, so the shell should leave an obvious place for a status indicator.
