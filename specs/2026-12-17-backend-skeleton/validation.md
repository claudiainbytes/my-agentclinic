# Validation: Backend skeleton (roadmap 0.1)

The work is complete and mergeable when every box below is checked.

## Functional
- [x] From `backend/`, `npm run start` boots without errors. <!-- check:backend-boot -->
- [x] `curl -i http://localhost:3001/health` returns `200 OK` with body `{"status":"ok"}`. <!-- check:backend-health -->
- [x] `PORT=4000 npm run start` serves `/health` on port 4000. <!-- check:backend-port -->

## Quality gates (run in `backend/`)
- [x] `npm run build` succeeds with `strict: true` in `tsconfig.json`. <!-- check:backend-build -->
- [x] `npm run lint` reports no errors. <!-- check:backend-lint -->
- [x] `npm test` passes, including the `HealthController` unit test. <!-- check:backend-test -->
- [x] `npm run test:e2e` passes, including the `GET /health` test (200 and `{ "status": "ok" }`). <!-- check:backend-e2e -->

## Cleanup and docs
- [x] Root `src/index.ts` and root `tsconfig.json` are gone; nothing in the repo references them. <!-- check:backend-root-placeholders -->
- [x] `.gitignore` excludes `node_modules`, `dist`, and `.env`; no build output or secrets are committed. <!-- check:backend-gitignore -->
- [x] `backend/.env.example` documents `PORT`. <!-- check:backend-env-example -->
- [x] `README.md` explains how to install, run, and test the backend, starting from a fresh clone. <!-- check:backend-readme -->
- [x] The placeholder note in `specs/tech-stack.md` is updated or removed. <!-- check:backend-techstack-note -->

## Scope guard
- [x] No database, frontend, or feature modules (agents, ailments, therapies, appointments) were added. <!-- check:backend-scope --> — _superseded: the database, frontend and feature modules arrived with the MVP (2026-12-23)_

## Merge readiness
- [x] All changes are on branch `phase-0-1-backend-skeleton`, with clear commits and a PR to `main`. <!-- check:backend-branch-pr -->
- [ ] A fresh clone, following only the README, reaches a passing `/health` check. <!-- check:backend-fresh-clone -->
