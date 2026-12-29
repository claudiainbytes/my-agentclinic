# Validation: Frontend skeleton (roadmap 0.2)

The work is complete and mergeable when every box below is checked.

## Functional
- [x] From `frontend/`, `npm run dev` boots without errors. <!-- check:frontend-boot -->
- [x] `http://localhost:3000` loads and shows the AgentClinic dashboard shell (title, nav placeholders, empty main area). <!-- check:frontend-home -->
- [ ] The browser console shows no errors on the home page. <!-- check:frontend-console -->

## Quality gates (run in `frontend/`)
- [x] `npm run build` succeeds with `strict: true` in `tsconfig.json`. <!-- check:frontend-build -->
- [x] `npm run lint` reports no errors. <!-- check:frontend-lint -->
- [x] `npm test` passes, including the home page component test. <!-- check:frontend-test -->

## Cleanup and docs
- [x] Template demo content and unused assets are removed. <!-- check:frontend-cleanup -->
- [x] `.gitignore` excludes `.next` and `node_modules` for the frontend; no build output is committed. <!-- check:frontend-gitignore -->
- [x] `README.md` explains how to install, run, and test the frontend, starting from a fresh clone. <!-- check:frontend-readme -->
- [x] Root `package.json` has `frontend:*` scripts that work. <!-- check:frontend-root-scripts -->

## Scope guard
- [x] No backend calls, no feature pages (agents, ailments, therapies, appointments), and no styling work beyond the template basics. <!-- check:frontend-scope --> — _superseded: backend calls (0.3), feature pages (MVP) and Pico.css styling were added later_
- [x] The backend still passes its own checks (`npm test` in `backend/`). <!-- check:frontend-backend-intact -->

## Merge readiness
- [x] All changes are on branch `phase-0-2-frontend-skeleton`, with clear commits and a PR to `main`. <!-- check:frontend-branch-pr -->
- [ ] A fresh clone, following only the README, reaches a loading home page. <!-- check:frontend-fresh-clone -->
