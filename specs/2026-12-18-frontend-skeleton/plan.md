# Plan: Frontend skeleton (roadmap 0.2)

Each group is small and ordered; later groups depend on earlier ones.

## 1. Scaffold the Next.js app
1. Create `frontend/` with `create-next-app` (TypeScript, ESLint, App Router, `src/` dir, npm, no git init).
2. Confirm `tsconfig.json` has `strict: true`.
3. Fix `compilerOptions` for TypeScript 6 editors: remove the unused, deprecated `baseUrl`, and set `types: ["node", "jest"]` so `describe`/`it`/`expect` resolve (TS 6 no longer auto-includes `@types/*`).
4. Confirm type definitions are installed as devDependencies: `@types/node`, `@types/jest`, `@types/express`, `@types/supertest`.
5. Confirm `npm run start`, `build`, `lint`, `test`, and `test:e2e` scripts exist.

## 2. Dashboard shell
1. Replace the template home page in `src/app/page.tsx` with the shell: header, placeholder nav, empty main area.
2. Set the page title and description in `src/app/layout.tsx`.
3. Strip the template's demo content and unused assets.
4. Keep a clearly marked spot in the header for the backend status (filled in 0.3).

## 3. Tests
1. Install Vitest with React Testing Library and `jsdom` in `frontend/`, and add `vitest.config.mts` and a `test` script.
2. Component test: the home page renders the "AgentClinic" title and the nav placeholders.

## 4. Root scripts
1. Add `frontend:dev`, `frontend:build`, and `frontend:test` to the root `package.json`, delegating to `frontend/`.

## 5. Documentation
1. Add a "Running the frontend" section to `README.md`: `cd frontend && npm install`, `npm run dev`, open `http://localhost:3000`, and how to test.
2. Update `specs/tech-stack.md` if the frontend tooling choices differ from what it states.

## 6. Final check
1. Walk through every item in `validation.md`.
2. Commit on this branch and open a PR to `main`.
