# Tech Stack

## Summary

| Layer | Choice |
| --- | --- |
| Language | TypeScript (strict mode) |
| Backend | NestJS (server-side TypeScript) |
| Frontend | Next.js (React, TypeScript) |
| Database | SQLite |
| Runtime | Node.js (current LTS) |
| Package manager | npm |
| Testing | Vitest (validation); Jest (existing Nest default tests) |

## Backend: NestJS

- Provides a REST API for agents, ailments, therapies, and appointments.
- Organized in modules, one per feature, matching the roadmap.
- Chosen for its popularity, structure, and first-class TypeScript support.

## Frontend: Next.js

- Provides the dashboard for agents and staff.
- Consumes the NestJS REST API.
- Chosen for its popularity and good support for fast, attractive pages.

## Database: SQLite

- Chosen because this project is a quick prototype: no separate server, a single local file, and zero setup.
- Used by the NestJS backend for agents, ailments, therapies, and appointments.
- Accessed with `better-sqlite3` (synchronous driver, no ORM). Request bodies are validated with `class-validator` and `class-transformer`.
- Can be swapped for a server database later if the project outgrows prototype status.

## Testing: Vitest

- Vitest is used to validate each feature against its `validation.md`.
- Run through an npm script (`test:vitest` in `backend/package.json`, `backend:test:vitest` from the repo root).
- The frontend uses Vitest with React Testing Library and jsdom (`npm test` in `frontend/`, `frontend:test` from the repo root).
- The existing Jest tests from the backend skeleton stay in place until they are migrated.

## Conventions

- TypeScript `strict` stays on, as in the existing `tsconfig.json`.
- Target modern evergreen browsers only.
- Keep the backend and frontend as two separate apps that talk over HTTP.
