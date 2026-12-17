# Requirements: Backend skeleton (roadmap 0.1)

## Scope

In scope:
- A NestJS app in `backend/` that starts and serves `GET /health`.
- Strict TypeScript, Jest unit and e2e tests, lint, and a working build.
- `PORT` configurable by environment variable.
- Removal of the placeholder root `src/index.ts` and `tsconfig.json`.
- README instructions for installing and running the backend.

Out of scope (later phases):
- The Next.js frontend (0.2) and frontend-to-backend connection (0.3).
- SQLite and any database code (first needed in 1.1).
- Agents, ailments, therapies, and appointments modules.
- Authentication, CORS, Docker, CI.

## Decisions

- **Layout**: separate `backend/` and `frontend/` folders, each with its own `package.json`, talking over HTTP. This follows `tech-stack.md` ("two separate apps"). Only `backend/` is created now.
- **Tooling**: TypeScript with `strict` on, npm, Jest (Nest default), current Node LTS.
- **Health response**: HTTP 200 with JSON `{ "status": "ok" }`. Simple and enough for 0.3 to display backend status.
- **Port**: `PORT` env var, default `3001`, so Next.js can use `3000` later.
- **Modules**: one Nest module per feature, per `tech-stack.md`. Health gets its own `HealthModule`.
- **Database**: not touched in this phase. The `/health` endpoint does not check the DB yet.

## Context

- Mission goal 1 (reliable, popular TypeScript stack) is the driver: a clean, tested skeleton that later phases build on.
- The roadmap says each phase must be shippable alone. 0.1 is "done when `GET /health` returns OK".
- `tech-stack.md` notes that the root `src/index.ts` and `tsconfig.json` are placeholders to be replaced when the backend is scaffolded. This phase does that.
- Audience is developers and staff, so the README must make it easy to run the backend in a few commands.
