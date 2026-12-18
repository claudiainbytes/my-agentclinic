# Plan: Backend skeleton (roadmap 0.1)

Each group is small and ordered; later groups depend on earlier ones.

## 1. Scaffold the NestJS app
1. Create `backend/` with the Nest CLI (npm, no git init), as its own app with its own `package.json`.
2. Confirm `tsconfig.json` has `strict: true` (the template only sets individual strict flags, so set `strict: true` explicitly).
3. Fix `compilerOptions` for TypeScript 6 editors: remove the unused, deprecated `baseUrl`, and set `types: ["node", "jest"]` so `describe`/`it`/`expect` resolve (TS 6 no longer auto-includes `@types/*`).
4. Confirm type definitions are installed as devDependencies: `@types/node`, `@types/jest`, `@types/express`, `@types/supertest`.
5. Confirm `npm run start`, `build`, `lint`, `test`, and `test:e2e` scripts exist.

## 2. Health endpoint
1. Add a `health` module (`HealthModule`, `HealthController`) and register it in `AppModule`.
2. Implement `GET /health` returning HTTP 200 with `{ "status": "ok" }`.
3. Remove the default `AppController`/`AppService` "Hello World" route if it is no longer needed.

## 3. Configuration
1. Read the port from the `PORT` env var in `main.ts`, defaulting to `3001` (leaves 3000 for Next.js in 0.2).
2. Add a `backend/.env.example` documenting `PORT`.
3. No database code in this phase. SQLite arrives with the first feature that needs it (1.1).

## 4. Tests
1. Unit test for `HealthController`.
2. Jest e2e test (supertest): `GET /health` returns 200 and `{ "status": "ok" }`.

## 5. Remove the placeholder skeleton
1. Delete root `src/index.ts` and root `tsconfig.json`.
2. Replace the root `package.json` build script and `typescript` dependency (root keeps only what the repo root needs, or convenience scripts that delegate to `backend/`). Regenerate or remove the root `package-lock.json` and `node_modules` accordingly.
3. Add `.gitignore` entries for `node_modules`, `dist`, and `.env`.

## 6. Documentation
1. Add a "Running the backend" section to `README.md`: prerequisites (Node LTS, npm), `cd backend && npm install`, `npm run start:dev`, `curl localhost:3001/health`, and how to run tests.
2. Update the `Notes` line in `specs/tech-stack.md` about the placeholder skeleton, since it is no longer true.

## 7. Final check
1. Walk through every item in `validation.md`.
2. Commit on this branch and open a PR to `main`.
