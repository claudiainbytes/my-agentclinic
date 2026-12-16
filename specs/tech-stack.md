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
| Testing | Jest (Nest default) |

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
- Can be swapped for a server database later if the project outgrows prototype status.

## Conventions

- TypeScript `strict` stays on, as in the existing `tsconfig.json`.
- Target modern evergreen browsers only.
- Keep the backend and frontend as two separate apps that talk over HTTP.

## Notes

- The current `src/index.ts` and root `tsconfig.json` are a placeholder skeleton. They will be replaced when the backend is scaffolded in roadmap phase 0.
