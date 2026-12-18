# Validation: Frontend skeleton (roadmap 0.2)

The work is complete and mergeable when every box below is checked.

## Functional
- [ ] From `frontend/`, `npm run dev` boots without errors.
- [ ] `http://localhost:3000` loads and shows the AgentClinic dashboard shell (title, nav placeholders, empty main area).
- [ ] The browser console shows no errors on the home page.

## Quality gates (run in `frontend/`)
- [ ] `npm run build` succeeds with `strict: true` in `tsconfig.json`.
- [ ] `npm run lint` reports no errors.
- [ ] `npm test` passes, including the home page component test.

## Cleanup and docs
- [ ] Template demo content and unused assets are removed.
- [ ] `.gitignore` excludes `.next` and `node_modules` for the frontend; no build output is committed.
- [ ] `README.md` explains how to install, run, and test the frontend, starting from a fresh clone.
- [ ] Root `package.json` has `frontend:*` scripts that work.

## Scope guard
- [ ] No backend calls, no feature pages (agents, ailments, therapies, appointments), and no styling work beyond the template basics.
- [ ] The backend still passes its own checks (`npm test` in `backend/`).

## Merge readiness
- [ ] All changes are on branch `phase-0-2-frontend-skeleton`, with clear commits and a PR to `main`.
- [ ] A fresh clone, following only the README, reaches a loading home page.
