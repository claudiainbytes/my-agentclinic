# Validation: Backend skeleton (roadmap 0.1)

The work is complete and mergeable when every box below is checked.

## Functional
- [ ] From `backend/`, `npm run start` boots without errors.
- [ ] `curl -i http://localhost:3001/health` returns `200 OK` with body `{"status":"ok"}`.
- [ ] `PORT=4000 npm run start` serves `/health` on port 4000.

## Quality gates (run in `backend/`)
- [ ] `npm run build` succeeds with `strict: true` in `tsconfig.json`.
- [ ] `npm run lint` reports no errors.
- [ ] `npm test` passes, including the `HealthController` unit test.
- [ ] `npm run test:e2e` passes, including the `GET /health` test (200 and `{ "status": "ok" }`).

## Cleanup and docs
- [ ] Root `src/index.ts` and root `tsconfig.json` are gone; nothing in the repo references them.
- [ ] `.gitignore` excludes `node_modules`, `dist`, and `.env`; no build output or secrets are committed.
- [ ] `backend/.env.example` documents `PORT`.
- [ ] `README.md` explains how to install, run, and test the backend, starting from a fresh clone.
- [ ] The placeholder note in `specs/tech-stack.md` is updated or removed.

## Scope guard
- [ ] No database, frontend, or feature modules (agents, ailments, therapies, appointments) were added.

## Merge readiness
- [ ] All changes are on branch `phase-0-1-backend-skeleton`, with clear commits and a PR to `main`.
- [ ] A fresh clone, following only the README, reaches a passing `/health` check.
